const AP_IN_CLASS = /^capsule_ap(\d+)$/;
const AP_IN_VALUE = /^capsule_ap(_|$)/;

// An AP capsule (ItemClassInfo Category CAPSULE): used, it gives its AP at once (game text: 使用膠囊可以立即獲得{0}AP)
export class ApCapsule {
    static CATEGORY = "CAPSULE";

    /**
     * the AP one capsule gives: its stored amount (the VALUE attribute, capsule_ap[VALUE:10000]), else the number in its class
     * (capsule_ap10000); null = not an AP capsule
     * @param {{ item_class_key: string, stored_value?: string }} val
     * @returns {number | null}
     */
    static apOf(val) {
        const inClass = val.item_class_key.match(AP_IN_CLASS);
        if (inClass === null && !AP_IN_VALUE.test(val.item_class_key)) return null;
        if (val.stored_value !== undefined) {
            const ap = Number(val.stored_value);
            return Number.isSafeInteger(ap) && ap > 0 ? ap : null;
        }
        return inClass === null ? null : Number(inClass[1]);
    }
}
