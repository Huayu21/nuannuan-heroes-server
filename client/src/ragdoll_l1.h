/* ragdoll_l1.h - vphysics ragdoll joint fix (x64 build only).
 *
 * One knob: nexon_api_proxy.ini
 *   [ragdoll]
 *   ragdoll=1        anything else (missing key included) stays idle
 */

#ifndef RAGDOLL_L1_H
#define RAGDOLL_L1_H

typedef void (*RagdollLogFn)(const char* fmt, ...);

/* Reads the [ragdoll] section from iniPath and, when enabled, starts the
 * bind thread that waits for vphysics.dll, verifies it byte-exactly and
 * repoints the ragdoll-constraint vtable slot at the L1 hook. Never
 * called before the proxy's supported-process gate. */
void RagdollStartOnce(const char* iniPath, RagdollLogFn logFn);

#endif
