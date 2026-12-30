/* ragdoll_l1.c - vphysics ragdoll joint fix (x64 build only).
 *
 * The x64 vphysics builds every ragdoll joint through one call:
 * IPhysicsEnvironment vtable slot +0x60 (CreateRagdollConstraint), which
 * feeds a PxD6Joint with two deviations from the IVP-era behavior:
 * swing limits come out as a symmetric cone built from the axis maxes
 * alone (mins dropped, max<=0 locked), and each joint carries a
 * pull-to-bind-pose drive. This module repoints that vtable slot at a
 * hook that (1) rewrites the constraint params into the port's joint
 * frame (x, z, -y) before the original builds the joint, and (2) restores
 * the exact asymmetric swing ranges on the finished joint and replaces
 * the bind-pose drive with a friction-torque velocity servo.
 *
 * Arm path: RagdollStartOnce reads the [ragdoll] ini knob; the bind
 * thread waits for vphysics.dll, verifies the module byte-exactly (RTTI
 * name, slot value, slot thunk bytes) and only then flips the slot.
 * Any mismatch stays unpatched and is logged. The D6 joint object is
 * reached through CPhysicsConstraint+0x40; the joint vtable slots used
 * here are the ones the game's own joint builder calls (+0x150 follows
 * the get/set alternation and is additionally guarded at runtime).
 *
 * Anchors (byte-verified against this build's bin_x64\vphysics.dll):
 *   env vtable 0x8AFA0, slot +0x60 at 0x8B000 -> thunk 0x243C0 -> builder
 *   0x1EC60; COL 0x9E658 -> TypeDescriptor name ".?AVCPhysicsEnvironment@@";
 *   limit params base ctor 0x1D3F0 (zeroes the 20-byte params block,
 *   ranges start at +0x14), drive ctor 0x1D1E0 (stiffness, damping,
 *   forceLimit, isAcceleration).
 */

#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <string.h>

#include "ragdoll_l1.h"

/* --- vphysics anchors (RVAs, 0x180000000 image) ------------------- */

#define RV_ENV_VTABLE             0x8AFA0
#define RV_CREATE_RAGDOLL_SLOT    0x8B000
#define RV_SLOT_THUNK             0x243C0
#define RV_COL_RVA                0x9E658
#define RV_LIMIT_PARAMS_BASE_CTOR 0x1D3F0
#define RV_DRIVE_CTOR             0x1D1E0
#define RV_ENV_TYPE_NAME          ".?AVCPhysicsEnvironment@@"

#define RV_THUNK_BYTES_LEN 64
static const unsigned char RV_THUNK_BYTES[RV_THUNK_BYTES_LEN] = {
    0x4C, 0x89, 0x4C, 0x24, 0x20, 0x4C, 0x89, 0x44,
    0x24, 0x18, 0x48, 0x89, 0x54, 0x24, 0x10, 0x48,
    0x89, 0x4C, 0x24, 0x08, 0x48, 0x83, 0xEC, 0x38,
    0x48, 0x8B, 0x44, 0x24, 0x60, 0x48, 0x89, 0x44,
    0x24, 0x20, 0x4C, 0x8B, 0x4C, 0x24, 0x58, 0x4C,
    0x8B, 0x44, 0x24, 0x50, 0x48, 0x8B, 0x54, 0x24,
    0x48, 0x48, 0x8B, 0x4C, 0x24, 0x40, 0xE8, 0x65,
    0xA8, 0xFF, 0xFF, 0x48, 0x83, 0xC4, 0x38, 0xC3
};

/* PxD6Joint vtable slots, byte offsets (the game's own builder calls all
 * of these except +0x150). */
#define D6_OFF_SET_TWIST_LIMIT  0x130
#define D6_OFF_SET_SWING_LIMIT  0x140
#define D6_OFF_SET_PYRAMID      0x150
#define D6_OFF_SET_DRIVE        0x160

/* PxD6DriveAxis: 3 = twist, 4 = swing1, 5 = swing2 (the builder's own
 * setMotion calls). */
#define D6_AXIS_TWIST   3
#define D6_AXIS_SWING1  4
#define D6_AXIS_SWING2  5

/* Constraint params/constraint layout (180-byte struct copied by the
 * builder; CPhysicsConstraint+0x40 holds the PxD6Joint*). */
#define RAGDOLL_PARAMS_SIZE   180
#define CONSTRAINT_JOINT_OFF  0x40

/* Tuning constants (formula: drive forceLimit = SCALE * the .phy friction
 * of that axis; the drive runs in acceleration mode like the game's own,
 * so the cap acts per unit mass and needs no kg). */
#define RAGDOLL_FRICTION_SCALE         1.0f
#define RAGDOLL_FRICTION_DRIVE_DAMPING 10.0f
#define RAGDOLL_DEG_TO_RAD             0.017453292519943295f

/* Stack buffer sizes for the PhysX value objects (actual sizes: pyramid
 * 0x24, drive 24; buffers add headroom). */
#define PYRAMID_BUF_SIZE 40
#define DRIVE_BUF_SIZE   32

/* --- constraint_ragdollparams_t ----------------------------------- */

typedef struct RagdollAxisLimit {
    float minRotation;
    float maxRotation;
    float angularVelocity;
    float torque;               /* the .phy friction of this axis */
} RagdollAxisLimit;

typedef struct RagdollBreakable {
    float strength;
    float forceLimit;
    float torqueLimit;
    float bodyMassScale[2];
    unsigned char isActive;
} RagdollBreakable;

typedef struct RagdollParams {
    RagdollBreakable constraint;      /* 0x00 */
    float constraintToReference[12];  /* 0x18 matrix3x4_t */
    float constraintToAttached[12];   /* 0x48 matrix3x4_t */
    int parentIndex;                  /* 0x78 */
    int childIndex;                   /* 0x7C */
    RagdollAxisLimit axes[3];         /* 0x80 x, y, z in degrees */
    unsigned char onlyAngularLimits;  /* 0xB0 */
    unsigned char isActive;           /* 0xB1 */
    unsigned char useClockwiseRotations; /* 0xB2 */
} RagdollParams;

/* --- function shapes ---------------------------------------------- */

typedef void* (*Fn_CreateRagdollConstraint)(void* env, void* ref, void* att,
                                            void* grp, const RagdollParams* p);
typedef void  (*Fn_LimitParamsBaseCtor)(void* self);
typedef void  (*Fn_DriveCtor)(void* self, float stiffness, float damping,
                              float forceLimit, int isAcceleration);
typedef void  (*Fn_JointOneArg)(void* joint, void* arg);
typedef void  (*Fn_SetDrive)(void* joint, int axis, void* drive);

/* --- module state --------------------------------------------------- */

static RagdollLogFn g_log = NULL;
static HMODULE g_vphysics = NULL;
static Fn_CreateRagdollConstraint g_origCreateRagdoll = NULL;
static Fn_LimitParamsBaseCtor g_limitBaseCtor = NULL;
static Fn_DriveCtor g_driveCtor = NULL;
static volatile LONG g_jointCount = 0;
static volatile LONG g_jointTuneDisabled = 0;

/* --- safe reads ----------------------------------------------------- */

static int RagdollReadable(const void* addr, size_t bytes)
{
    MEMORY_BASIC_INFORMATION mbi;

    if (addr == NULL) return 0;
    if (VirtualQuery(addr, &mbi, sizeof(mbi)) == 0) return 0;
    if (mbi.State != MEM_COMMIT) return 0;
    if ((uintptr_t)addr + bytes >
        (uintptr_t)mbi.BaseAddress + mbi.RegionSize) return 0;
    return 1;
}

static int RagdollInModule(HMODULE mod, const void* addr)
{
    MEMORY_BASIC_INFORMATION mbi;

    if (mod == NULL || addr == NULL) return 0;
    if (VirtualQuery(addr, &mbi, sizeof(mbi)) == 0) return 0;
    if (mbi.State != MEM_COMMIT) return 0;
    return mbi.AllocationBase == (void*)mod;
}

static UINT64 RagdollReadQ(const void* addr)
{
    if (!RagdollReadable(addr, 8)) return 0;
    return *(const UINT64*)addr;
}

/* --- module verification -------------------------------------------- */

static int RagdollVerifyModule(HMODULE h)
{
    UINT64 colPtr, slotVal;
    UINT32 tdRva;
    const char* tdName;
    size_t paramsSize = sizeof(RagdollParams);

    /* the params struct must match the 180 bytes the builder copies */
    if (paramsSize != (size_t)RAGDOLL_PARAMS_SIZE) return 0;

    colPtr = RagdollReadQ((const void*)((uintptr_t)h + RV_ENV_VTABLE - 8));
    if (colPtr != (UINT64)(uintptr_t)h + RV_COL_RVA) return 0;

    tdRva = (UINT32)RagdollReadQ((const void*)((uintptr_t)colPtr + 12));
    if (tdRva == 0) return 0;
    tdName = (const char*)(uintptr_t)((UINT64)(uintptr_t)h + tdRva + 16);
    if (!RagdollReadable((const void*)(uintptr_t)tdName,
                         sizeof(RV_ENV_TYPE_NAME))) return 0;
    if (memcmp(tdName, RV_ENV_TYPE_NAME, sizeof(RV_ENV_TYPE_NAME)) != 0) return 0;

    slotVal = RagdollReadQ((const void*)((uintptr_t)h + RV_CREATE_RAGDOLL_SLOT));
    if (slotVal != (UINT64)(uintptr_t)h + RV_SLOT_THUNK) return 0;

    if (!RagdollReadable((const void*)((uintptr_t)h + RV_SLOT_THUNK),
                         RV_THUNK_BYTES_LEN)) return 0;
    if (memcmp((const void*)((uintptr_t)h + RV_SLOT_THUNK),
               RV_THUNK_BYTES, RV_THUNK_BYTES_LEN) != 0) return 0;
    return 1;
}

/* --- the joint-frame remap ------------------------------------------ */

typedef struct RagdollSwingRanges {
    float twistMin, twistMax;    /* degrees, Source x */
    float swing1Min, swing1Max;  /* degrees, port y = -Source z */
    float swing2Min, swing2Max;  /* degrees, port z = Source y */
} RagdollSwingRanges;

static void RagdollIntendedRanges(const RagdollParams* src,
                                  RagdollSwingRanges* out)
{
    out->twistMin = src->axes[0].minRotation;
    out->twistMax = src->axes[0].maxRotation;
    out->swing1Min = -src->axes[2].maxRotation;
    out->swing1Max = -src->axes[2].minRotation;
    out->swing2Min = src->axes[1].minRotation;
    out->swing2Max = src->axes[1].maxRotation;
}

static float RagdollMaxAbs(float a, float b)
{
    float aa = a < 0 ? -a : a;
    float bb = b < 0 ? -b : b;
    return aa > bb ? aa : bb;
}

/* Rewrites dst->axes from src->axes so the port's own limit machinery
 * produces the intended ranges:
 *   port frame (x, z, -y): twist = Source x, swing1 = -Source z,
 *   swing2 = Source y;
 *   asymmetric swing ranges are fed symmetrized [-r, +r]
 *   (r = larger magnitude side) because the port drops the min and
 *   locks max <= 0 - the exact range is restored on the joint after;
 *   when useClockwiseRotations is set the port maps (min,max) ->
 *   (-max,min), so feeding the pre-image (B, -A) yields (A, B).
 * The friction travels with its source axis: port swing1 carries
 * Source-z friction, port swing2 carries Source-y friction. */
static void RagdollRemapAxes(const RagdollParams* src, RagdollParams* dst)
{
    RagdollSwingRanges r;
    unsigned char clockwise;
    float r1, r2;
    int sym1, sym2;
    float f1Min, f1Max, f2Min, f2Max;

    RagdollIntendedRanges(src, &r);
    clockwise = src->useClockwiseRotations;
    r1 = RagdollMaxAbs(r.swing1Min, r.swing1Max);
    r2 = RagdollMaxAbs(r.swing2Min, r.swing2Max);
    sym1 = (r.swing1Min == -r.swing1Max);
    sym2 = (r.swing2Min == -r.swing2Max);
    f1Min = sym1 ? r.swing1Min : -r1;
    f1Max = sym1 ? r.swing1Max : r1;
    f2Min = sym2 ? r.swing2Min : -r2;
    f2Max = sym2 ? r.swing2Max : r2;

    dst->axes[0].minRotation = clockwise ? r.twistMax : r.twistMin;
    dst->axes[0].maxRotation = clockwise ? -r.twistMin : r.twistMax;
    dst->axes[1].minRotation = clockwise ? f1Max : f1Min;
    dst->axes[1].maxRotation = clockwise ? -f1Min : f1Max;
    dst->axes[2].minRotation = clockwise ? f2Max : f2Min;
    dst->axes[2].maxRotation = clockwise ? -f2Min : f2Max;

    dst->axes[0].torque = src->axes[0].torque;
    dst->axes[1].torque = src->axes[2].torque;
    dst->axes[2].torque = src->axes[1].torque;
}

/* --- joint post-fix -------------------------------------------------- */

static void RagdollApplyPyramid(void* joint, void** vt,
                                const RagdollSwingRanges* r)
{
    Fn_JointOneArg setPyramid;
    __declspec(align(8)) unsigned char py[PYRAMID_BUF_SIZE];
    float rad = RAGDOLL_DEG_TO_RAD;

    if (vt[D6_OFF_SET_PYRAMID / 8] == NULL) return;
    if (!RagdollInModule(g_vphysics, vt[D6_OFF_SET_PYRAMID / 8])) return;
    setPyramid = (Fn_JointOneArg)(uintptr_t)vt[D6_OFF_SET_PYRAMID / 8];

    memset(py, 0, sizeof(py));
    g_limitBaseCtor(py);
    ((float*)py)[1] = 4.0f;                  /* +0x04 spring stiffness */
    ((float*)py)[5] = r->swing1Min * rad;    /* +0x14 yMin */
    ((float*)py)[6] = r->swing1Max * rad;    /* +0x18 yMax */
    ((float*)py)[7] = r->swing2Min * rad;    /* +0x1C zMin */
    ((float*)py)[8] = r->swing2Max * rad;    /* +0x20 zMax */
    setPyramid(joint, py);
}

static void RagdollApplyFrictionDrive(void* joint, void** vt, int axis,
                                      float friction)
{
    Fn_SetDrive setDrive;
    __declspec(align(8)) unsigned char drive[DRIVE_BUF_SIZE];

    if (vt[D6_OFF_SET_DRIVE / 8] == NULL) return;
    if (!RagdollInModule(g_vphysics, vt[D6_OFF_SET_DRIVE / 8])) return;
    setDrive = (Fn_SetDrive)(uintptr_t)vt[D6_OFF_SET_DRIVE / 8];

    memset(drive, 0, sizeof(drive));
    /* velocity servo: stiffness 0, damped toward zero angular velocity,
     * capped at SCALE * friction - acceleration mode like the game's own
     * drive, so friction 0 leaves the axis free */
    g_driveCtor(drive, 0.0f, RAGDOLL_FRICTION_DRIVE_DAMPING,
                RAGDOLL_FRICTION_SCALE * friction, 1);
    setDrive(joint, axis, drive);
}

static void RagdollTuneConstraintInner(void* constraint, const RagdollParams* src)
{
    UINT64 jointPtr;
    void* joint;
    void** vt;
    RagdollSwingRanges r;
    int asymmetric;

    jointPtr = RagdollReadQ((const void*)((uintptr_t)constraint +
                                          CONSTRAINT_JOINT_OFF));
    if (jointPtr == 0) return;
    joint = (void*)(uintptr_t)jointPtr;
    if (!RagdollReadable(joint, 8)) return;
    vt = *(void***)joint;
    if (!RagdollInModule(g_vphysics, (const void*)vt)) return;
    if (vt[D6_OFF_SET_TWIST_LIMIT / 8] == NULL ||
        vt[D6_OFF_SET_SWING_LIMIT / 8] == NULL ||
        vt[D6_OFF_SET_DRIVE / 8] == NULL) return;

    RagdollIntendedRanges(src, &r);
    asymmetric = (r.swing1Min != -r.swing1Max) || (r.swing2Min != -r.swing2Max);
    if (asymmetric) RagdollApplyPyramid(joint, vt, &r);

    RagdollApplyFrictionDrive(joint, vt, D6_AXIS_TWIST, src->axes[0].torque);
    RagdollApplyFrictionDrive(joint, vt, D6_AXIS_SWING1, src->axes[2].torque);
    RagdollApplyFrictionDrive(joint, vt, D6_AXIS_SWING2, src->axes[1].torque);

    InterlockedIncrement(&g_jointCount);
    g_log("ragdoll: joint %u tuned: twist [%.1f %.1f] fric %.3f, "
          "swing1 [%.1f %.1f] fric %.3f, swing2 [%.1f %.1f] fric %.3f%s",
          (unsigned)g_jointCount, r.twistMin, r.twistMax,
          src->axes[0].torque, r.swing1Min, r.swing1Max,
          src->axes[2].torque, r.swing2Min, r.swing2Max,
          src->axes[1].torque, asymmetric ? ", pyramid" : "");
}

static void RagdollTuneConstraint(void* constraint, const RagdollParams* src)
{
    if (g_jointTuneDisabled != 0) return;
    __try {
        RagdollTuneConstraintInner(constraint, src);
    }
    __except (EXCEPTION_EXECUTE_HANDLER) {
        InterlockedExchange(&g_jointTuneDisabled, 1);
        g_log("ragdoll: joint tune faulted - post-fix disabled for the "
              "rest of the run");
    }
}

/* --- the vtable slot hook -------------------------------------------- */

static void* RagdollHook(void* env, void* ref, void* att, void* grp,
                         const RagdollParams* p)
{
    RagdollParams q;
    void* constraint;

    if (p == NULL) return g_origCreateRagdoll(env, ref, att, grp, p);
    q = *p;
    RagdollRemapAxes(p, &q);
    constraint = g_origCreateRagdoll(env, ref, att, grp, &q);
    if (constraint != NULL) RagdollTuneConstraint(constraint, p);
    return constraint;
}

/* --- bind thread ------------------------------------------------------ */

static int RagdollPatchSlot(HMODULE h)
{
    void** slot = (void**)((uintptr_t)h + RV_CREATE_RAGDOLL_SLOT);
    DWORD old = 0;

    if (!RagdollInModule(h, (const void*)slot)) return 0;
    g_origCreateRagdoll = (Fn_CreateRagdollConstraint)
        (uintptr_t)((char*)h + RV_SLOT_THUNK);
    g_limitBaseCtor = (Fn_LimitParamsBaseCtor)
        (uintptr_t)((char*)h + RV_LIMIT_PARAMS_BASE_CTOR);
    g_driveCtor = (Fn_DriveCtor)(uintptr_t)((char*)h + RV_DRIVE_CTOR);
    if (!VirtualProtect(slot, sizeof(void*), PAGE_READWRITE, &old)) return 0;
    *slot = (void*)(uintptr_t)RagdollHook;
    VirtualProtect(slot, sizeof(void*), old, &old);
    return 1;
}

static DWORD WINAPI RagdollBindThread(LPVOID unused)
{
    HMODULE h = NULL;
    int i;

    (void)unused;
    for (i = 0; i < 1200; ++i) {               /* up to ~120 s */
        h = GetModuleHandleA("vphysics.dll");
        if (h != NULL) break;
        Sleep(100);
    }
    if (h == NULL) {
        g_log("ragdoll: vphysics.dll never loaded - idle");
        return 0;
    }
    if (!RagdollVerifyModule(h)) {
        g_log("ragdoll: vphysics.dll verification FAILED - REFUSED, "
              "original behavior kept");
        return 0;
    }
    g_vphysics = h;
    if (!RagdollPatchSlot(h)) {
        g_log("ragdoll: slot patch failed - REFUSED, original kept");
        g_vphysics = NULL;
        return 0;
    }
    g_log("ragdoll: armed - CreateRagdollConstraint slot +0x60 patched "
          "(frame remap + asymmetric swing restore + friction drives)");
    return 0;
}

/* --- entry ------------------------------------------------------------ */

void RagdollStartOnce(const char* iniPath, RagdollLogFn logFn)
{
    UINT enabled;
    HANDLE hThread;

    if (iniPath == NULL || logFn == NULL) return;
    enabled = GetPrivateProfileIntA("ragdoll", "ragdoll", 0, iniPath);
    if (enabled != 1) return;
    g_log = logFn;
    hThread = CreateThread(NULL, 0, RagdollBindThread, NULL, 0, NULL);
    if (hThread != NULL) CloseHandle(hThread);
}
