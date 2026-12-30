/** @import { SelectGachaTable } from "../../Repos/Db3/Tables/SelectGachaTable.js" */
/** @import { GainedItem } from "./GainedItems.js" */
/** @typedef {{ id: bigint, drawNo: number, sourceKey: string, product: GainedItem, alternative: GainedItem }} GachaDrawn a stored draw (gacha_draws): its voucher, the product and its alternative */

// a select gacha draw: one voucher per draw, one of the voucher's products (SelectGachaRecipe_Client rows without ParentID) drawn with
// its alternative (the child row: the voucher's coupons x Count). The take picks one of the two; either comes with one coupon of the
// voucher (the product and the alternative alike): the class the draw's alternative row names in db3
// x1 (read from db3, not built from the SelectGachaID; a class that is no item class gives the coupon taken
// earlier instead), its bind unknown, placeholder not bound)
export class SelectGachaDraw {
    static VOUCHERS_PER_DRAW = 1;
    // the draw list numbers a draw's rows: slot 1 the product, slot 2 its alternative
    static PRODUCT_SLOT = 1;
    static ALTERNATIVE_SLOT = 2;
    static BONUS_COUPON_QUANTITY = 1;
    static BONUS_COUPON_IS_BOUND = false;
    // the coupon when the alternative's class is no item class (the one taken earlier)
    static STAND_IN_BONUS_COUPON = "coupon_selectg_crystal_261117_zhtw";

    /**
     * the coupon a taken pick of the draw comes with: one of its alternative's class, STAND_IN_BONUS_COUPON when that is no item class
     * @param {{ alternative: GainedItem }} draw @param {(itemKey: string) => boolean} isItemClass @returns {GainedItem}
     */
    static bonusCouponOf({ alternative }, isItemClass) {
        const itemKey = isItemClass(alternative.itemKey) ? alternative.itemKey : SelectGachaDraw.STAND_IN_BONUS_COUPON;
        return { itemKey, quantity: SelectGachaDraw.BONUS_COUPON_QUANTITY, isBound: SelectGachaDraw.BONUS_COUPON_IS_BOUND, colours: null, expiresAt: null };
    }

    /**
     * the draw list's rows: per draw its product row (PRODUCT_SLOT), then its alternative row (ALTERNATIVE_SLOT), each with its voucher
     * and quantity
     * @param {GachaDrawn[]} draws @returns {{ voucherKey: string, drawNo: number, slotNo: number, itemKey: string, quantity: number }[]}
     */
    static listRowsOf(draws) {
        return draws.flatMap(draw => [
            { voucherKey: draw.sourceKey, drawNo: draw.drawNo, slotNo: SelectGachaDraw.PRODUCT_SLOT, itemKey: draw.product.itemKey, quantity: draw.product.quantity },
            { voucherKey: draw.sourceKey, drawNo: draw.drawNo, slotNo: SelectGachaDraw.ALTERNATIVE_SLOT, itemKey: draw.alternative.itemKey, quantity: draw.alternative.quantity },
        ]);
    }

    /**
     * the draws the picked rows name, each with the slot picked; a pick no held draw has, or a draw picked twice = null
     * @param {GachaDrawn[]} draws @param {{ drawNo: number, slotNo: number, itemKey: string }[]} picks
     * @returns {{ draw: GachaDrawn, slotNo: number }[] | null}
     */
    static takenOf(draws, picks) {
        const rows = SelectGachaDraw.listRowsOf(draws);
        if (!picks.every(pick => rows.some(row => row.drawNo === pick.drawNo && row.slotNo === pick.slotNo && row.itemKey === pick.itemKey))) return null;
        if (new Set(picks.map(pick => pick.drawNo)).size !== picks.length) return null;
        return picks.map(pick => ({ draw: draws.find(draw => draw.drawNo === pick.drawNo), slotNo: pick.slotNo }));
    }
}
