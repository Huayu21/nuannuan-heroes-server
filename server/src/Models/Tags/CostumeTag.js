import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";

export class CostumeTag extends Tag {
    static COSTUME_TYPE_ORDER = [3, 1, 100, 102, 6, 4, 5, 8, 7, 101, 0, 9, 10, 200];
    static COLOUR_ORDER = [9, 10, 11, 3, 4, 5, 6, 7, 8, 300, 301, 302, 306, 307, 308, 18, 19, 20, 12, 13, 14, 15, 16, 17, 24, 25, 26, 21, 22, 23, 303, 304, 305, 0, 1, 2, 27, 28, 29, 30, 31, 32, 600, 601, 602];
    static AVATAR_WORN_ORDER = [3, 1, 2, 100, 102, 6, 4, 5, 8, 7, 101, 0, 9, 10, 200];
    static ENHANCE_ORDER = [3, 1, 2, 100, 102, 6, 4, 5, 8, 7];
    static DECORATION_TYPE_ORDER = [0, 3, 2, 6, 1, 4, 7];
    static DECORATION_COLOUR_ORDER = [0, 1, 2, 9, 10, 11, 6, 7, 8, 18, 19, 20, 3, 4, 5, 12, 13, 14, 21, 22, 23];
    static MORPH_ORDER = [0, 23, 24, 15, 16, 17, 18, 19, 20, 22, 25, 40, 136, 188, 191, 129, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187];
    static TOWN_EFFECT = 0;
    static UNKNOWN_FIELD_104 = 0;
    static UNKNOWN_FIELD_110 = -1;
    static EMPTY_LIST = 1;
    static PRESENT = 1;
    static ABSENT = 0;
    static PET_SUMMONED_STATE = 4;
    static PET_ROSTER_INDEX = 0;
    static PET_UNKNOWN_LIST = 1;
    static PET_SKILL_PAD = 0;
    static PET_SKILL_NO_END = 0xFFFFFFFFFFFFFFFFn;
    static MATE_SELECTED = 1;
    static MATE_UNKNOWN_30 = 0xFFFFFFFF;
    static MATE_UNKNOWN_40 = 0;

    // [cp count + 1] [u32 key] value per key, in the order given
    static _map(map, order, value) {
        const known = order.filter(key => map.has(key));
        const rest = [...map.keys()].filter(key => !order.includes(key)).sort((a, b) => a - b);
        const keys = [...known, ...rest];
        return Buffer.concat([this._cp(keys.length + 1), ...keys.flatMap(key => [this._u32(key), value(map.get(key))])]);
    }

    /** the character select form of a COSTUME record: every map ascending @param {object} look a CharLook.roster layer @returns {Buffer} */
    static _rosterCostume(look) {
        const i32 = value => this._i32(value);
        const u8 = value => this._u8(value);
        const u32 = value => this._u32(value);
        return this._costumeBytes(look, [
            this._map(look.costumeTypes, [], i32),
            this._map(look.colours, [], u32),
            this._map(look.secondColours, [], u32),
            this._map(look.avatarWorn, [], u8),
        ], [
            this._map(look.pollution, [], u8),
            this._map(look.enhanceEffects, [], i32),
            this._map(look.decorationTypes, [], i32),
            this._map(look.decorationColours, [], u32),
            this._map(look.decorationSecondColours, [], u32),
        ], this._map(look.morphs, [], value => this._f32(value)), this._i32(this.UNKNOWN_FIELD_110));
    }

    /** @param {object} look a layer of CharLook @returns {Buffer} */
    static _costume(look) {
        return this._orderedCostume(look, this._i32(this.UNKNOWN_FIELD_110));
    }

    /** a village look snapshot's current look, closed by its decoration crystal state @param {object} look a layer of CharLook @param {number} crystalState @returns {Buffer} */
    static _costumeWithCrystal(look, crystalState) {
        return this._orderedCostume(look, this._u32(crystalState));
    }

    /** @param {object} look a layer of CharLook @param {Buffer} closingField the record's last u32 @returns {Buffer} */
    static _orderedCostume(look, closingField) {
        const i32 = value => this._i32(value);
        const u8 = value => this._u8(value);
        const u32 = value => this._u32(value);
        return this._costumeBytes(look, [
            this._map(look.costumeTypes, this.COSTUME_TYPE_ORDER, i32),
            this._map(look.colours, this.COLOUR_ORDER, u32),
            this._map(look.secondColours, this.COLOUR_ORDER, u32),
            this._map(look.avatarWorn, this.AVATAR_WORN_ORDER, u8),
        ], [
            this._map(look.pollution, this.COSTUME_TYPE_ORDER, u8),
            this._map(look.enhanceEffects, this.ENHANCE_ORDER, i32),
            this._map(look.decorationTypes, this.DECORATION_TYPE_ORDER, i32),
            this._map(look.decorationColours, this.DECORATION_COLOUR_ORDER, u32),
            this._map(look.decorationSecondColours, this.DECORATION_COLOUR_ORDER, u32),
        ], this._map(look.morphs, this.MORPH_ORDER, value => this._f32(value)), closingField);
    }

    // the record around its maps, which differ by form in key order
    static _costumeBytes(look, firstMaps, secondMaps, morphs, closingField) {
        const emptyList = this._cp(this.EMPTY_LIST);
        const innerRows = rows => Buffer.concat([this._cp(rows.length + 1), ...rows.flatMap(([key, value]) => [this._u32(key), this._i32(value)])]);
        return Buffer.concat([
            ...firstMaps,
            this._map(look.avatarValues ?? new Map(), [], value => this._i32(value)),
            ...secondMaps,
            innerRows(look.innerColours),
            innerRows(look.innerColours.map(([key]) => [key, 0])),
            emptyList,
            emptyList,
            this._i32(look.eyebrowBrightness),
            this._i32(look.beardBrightness),
            this._i32(look.faceShininess),
            this._i32(look.bodyShininess),
            this._u32(look.height),
            this._u32(look.bust),
            this._i32(look.facePaintX),
            this._i32(look.facePaintY),
            this._i32(look.facePaintRotate),
            this._i32(look.facePaintScale),
            this._u8(look.hideHelmet),
            this._u8(look.weaponEffectPlaceholder),
            this._u8(look.hideWeapon),
            this._u8(look.hideSubWeapon),
            this._i32(look.weaponEffect),
            this._i32(look.bodyPaintX),
            this._i32(look.bodyPaintY),
            this._i32(look.bodyPaintRotate),
            this._i32(look.bodyPaintScale),
            this._i32(look.bodyPaintSurface),
            this._i32(look.bodyPaintClip),
            this._i32(look.bodyPaintBlend),
            morphs,
            this._i32(this.TOWN_EFFECT),
            this._i32(this.UNKNOWN_FIELD_104),
            closingField,
        ]);
    }

    static _pet(pet, now) {
        if (pet === null) return this._u8(this.ABSENT);
        return this._petRecord(pet, this.PET_ROSTER_INDEX, this.PET_SUMMONED_STATE, this._u64(BigInt(TimeUtil.dotNetBinaryUtcOfTicks(TimeUtil.dotNetTicksText(now)))));
    }

    // state, and the snapshot of the time as the packet has it
    static _petRecord(pet, slotNo, state, snapshot) {
        const skills = pet.skills ?? [];
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(pet.id),
            this._str(pet.pet_name),
            this._u32(pet.pet_info_id),
            this._u32(slotNo),
            this._u32(pet.pet_level),
            this._u32(pet.exp),
            this._u32(pet.hunger),
            this._u8(this.PRESENT),
            this._u32(pet.required_exp ?? 0),
            this._u32(pet.max_exp ?? 0),
            this._u32(pet.hp ?? 0),
            this._u32(pet.res_damage ?? 0),
            this._u32(pet.hp_recovery ?? 0),
            this._u32(pet.def_break ?? 0),
            this._u32(pet.atk_balance ?? 0),
            this._u32(pet.atk ?? 0),
            this._u32(pet.def ?? 0),
            this._u32(pet.critical ?? 0),
            this._u32(pet.res_critical ?? 0),
            this._cp(skills.length + 1),
            ...skills.flatMap(skill => [
                this._u8(this.PRESENT),
                this._u32(skill.pet_skill_id),
                this._u32(skill.slot_no),
                this._u32(skill.skill_value),
                this._u8(this.PET_SKILL_PAD),
                this._u64(this.PET_SKILL_NO_END),
            ]),
            this._cp(this.PET_UNKNOWN_LIST),
            this._u8(state),
            this._u32(pet.active_seconds_left),
            snapshot,
        ]);
    }

    static _mate(mate) {
        if (mate === null) return this._u8(this.ABSENT);
        return this._mateRecord(mate, mate.record_attack, mate.record_critical, this.MATE_SELECTED);
    }

    static mateWithOwnerShare(mate, ownerMainAttack, ownerCritical) {
        const { attack, critical } = this._mateShare(mate, ownerMainAttack, ownerCritical);
        return { ...mate, record_attack: attack, record_critical: critical };
    }

    static mateWithOwnStats(mate) {
        return { ...mate, record_attack: mate.atk + mate.bonus.atk, record_critical: mate.critical + mate.bonus.critical };
    }

    static _mateShare(mate, ownerMainAttack, ownerCritical) {
        // ATK / Critical = own + rank bonus + trunc(PlayerStatPercent * the owner's total)
        const share = value => Math.trunc(Math.round(mate.player_stat_percent * value * 1e6) / 1e6);
        return { attack: mate.atk + mate.bonus.atk + share(ownerMainAttack), critical: mate.critical + mate.bonus.critical + share(ownerCritical) };
    }

    // attack and critical as the packet counts them; the tail [-1, the mate's uid, 0]
    static _mateRecord(mate, attack, critical, selected) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(mate.mate_id),
            this._u8(this.PRESENT),
            this._u32(attack),
            this._u32(mate.balance + mate.bonus.balance),
            this._u32(critical),
            this._u32(mate.crit_factor + mate.bonus.crit_factor),
            this._u32(mate.atk_absolute + mate.bonus.atk_absolute),
            this._u32(mate.motion_speed),
            this._cp(mate.skills.length + 1),
            ...mate.skills.flatMap(skill => [this._u8(this.PRESENT), this._u32(skill.mate_skill_id), this._u32(skill.skill_rank)]),
            this._u8(selected),
            this._u8(mate.body_group1_idx),
            this._u8(mate.body_group2_idx),
            this._u8(mate.body_group3_idx),
            this._u8(mate.body_group4_idx),
            this._u32(this.MATE_UNKNOWN_30),
            this._u64(mate.uid),
            this._u32(this.MATE_UNKNOWN_40),
        ]);
    }
}
