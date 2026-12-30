import { BodyShape } from "../Char/BodyShape.js";
import { ItemEnhance } from "./ItemEnhance.js";

// what an item shows from its items.val: its attributes, colours, enchant lines and expiry
export class ItemAttributes {
    // an open slot 2 without an enchant: the attribute value "EMPTY"; slot 1 has no attribute then
    static EMPTY_SLOT = "EMPTY";
    // items.val keeps colour sets only: these categories and any item with several sets show them as COLOR_EX_n
    static DYE_CATEGORIES = ["AVATAR_TUNIC", "AVATAR_PANTS", "AVATAR_HELM", "AVATAR_GLOVES", "AVATAR_BOOTS", "AVATAR_WEAPON"];
    static NO_COLOUR = 0xFFFFFFFF;
    static WIRE_COLOURS = 6;
    static GEM_TYPES = { diamond: 0, sapphire: 1, ruby: 2, emerald: 3 };
    static GEM_STATS = { ATK: 0, MATK: 1, DEF: 2, HP: 8 };
    static COLOUR_RGB = 0xFFFFFF;
    static HAIRTONE_META_2 = -1;
    // an expiry counted down from a buy: EXPIRE "" (-1)<unix seconds>
    static COUNTDOWN_EXPIRY_META_1 = -1;
    static MS_PER_SECOND = 1000;
    static LOOK_META = 1;
    // the QUALITY value of an item no crafter made
    static NO_CRAFTER = "";
    static UNIX_EPOCH_TICKS = 621355968000000000n;
    static TICKS_PER_MS = 10000n;
    // the one attribute order on the wire; a name not listed goes last, TUNING_x after TUNING_ORDER
    static ORDER = ["ANTIBIND", "BLOCK", "ENHANCE", "PREFIX", "PREFIX_1", "SUFFIX", "SUFFIX_1", "ENHANCE_ACC", "RESTORED", "ABILITY", "GEMSTONEINFO", "GS_0", "GS_1", "GS_2", "GS_3",
        "SPIRIT_INJECTION", "SPIRIT_INJECTION_1", "TUNING_ORDER", "SELECT_SLOT_SI", "SELECT_SLOT_PRE", "SELECT_SLOT_SUF", "EXPIRE", "VALUE", "LOOK", "COLOR_EX_0"];

    /**
     * @param {object} val items.val
     * @param {string} category items.category
     * @param {number} classId the owner's class (a body shape item's morph ids)
     * @returns {{ name: string, value: string, meta1: number, meta2: number }[]} in wire order
     */
    static of(val, category, classId) {
        const attributes = [];
        const add = (name, value, meta1, meta2) => attributes.push({ name, value: String(value), meta1, meta2 });
        const addHeld = (name, value) => {
            if (value !== undefined && value !== null) add(name, value, 0, 0);
        };
        const [prefix1, prefix2] = val.prefix_slots ?? [];
        const [suffix1, suffix2] = val.suffix_slots ?? [];
        const [spirit1, spirit2] = val.spirit_slots ?? [];
        if (val.enhance_level !== undefined) add(ItemEnhance.kindOf(category), val.enhance_level, 0, 0);
        if (prefix1 !== this.EMPTY_SLOT) addHeld("PREFIX", prefix1);
        addHeld("PREFIX_1", prefix2);
        addHeld("SELECT_SLOT_PRE", val.prefix_idx);
        if (suffix1 !== this.EMPTY_SLOT) addHeld("SUFFIX", suffix1);
        addHeld("SUFFIX_1", suffix2);
        addHeld("SELECT_SLOT_SUF", val.suffix_idx);
        addHeld("SELECT_SLOT_SI", val.spirit_idx);
        if (spirit1 !== undefined && spirit1 !== null) add("SPIRIT_INJECTION", spirit1.stat, spirit1.amount ?? 0, 0);
        if (spirit2 !== undefined && spirit2 !== null) add("SPIRIT_INJECTION_1", spirit2.stat, spirit2.amount ?? 0, 0);
        const kinds = val.gem_kinds ?? [];
        const stones = val.gem_stones ?? [];
        if (kinds.length > 0 || stones.length > 0) {
            add("GEMSTONEINFO", kinds.map(({ gem_type: type, grade }) => `${this.GEM_TYPES[type] ?? Number(type)};${grade}`).join(";"), 0, 0);
            for (const { socket_idx: socket, grade, gemstone_info_id: infoId, stats } of stones) {
                add(`GS_${socket}`, stats.map(({ stat, amount }) => `${this.GEM_STATS[stat] ?? Number(stat)};${amount}`).join(";"), grade ?? 0, infoId ?? 0);
            }
        }
        addHeld("TUNING_ORDER", val.refine_order);
        for (const [stat, amount] of Object.entries(val.refine_stats ?? {})) add(`TUNING_${stat}`, amount, 0, 0);
        if (val.look_item_class !== undefined) add("LOOK", val.look_item_class, this.LOOK_META, 0);
        if (this.isDyed(val, category)) {
            val.color_sets.forEach((set, index) => {
                add(`COLOR_EX_${index}`, this.wireColours(set).join(";"), index === (val.color_set_idx ?? 0) ? 1 : 0, 0);
                const inner = val.cinner_color_sets?.[index];
                if (inner) add(`CINNER_COLOR_${index}`, this.wireColours(inner).join(";"), 0, 0);
            });
        }
        if (val.body_shape !== undefined) {
            const { height, bust } = val.body_shape;
            addHeld("BODY_0", val.skin === undefined ? undefined : val.skin & this.COLOUR_RGB);
            addHeld("BODY_1", val.face_shininess);
            addHeld("BODY_2", val.eye === undefined ? undefined : val.eye & this.COLOUR_RGB);
            addHeld("BODY_3", val.eyebrow_type);
            addHeld("BODY_4", val.eyebrow_color === undefined ? undefined : val.eyebrow_color & this.COLOUR_RGB);
            addHeld("BODY_5", val.body_shininess);
            add("BODY_6", Math.round(height * 100), 0, 0);
            addHeld("BODY_7", bust === undefined ? undefined : Math.round(bust * 100));
            BodyShape.toCoreMorphs(classId, val.body_shape)
                .filter(({ magnitude }) => magnitude !== 0)
                .forEach(({ morph, magnitude }, index) => add(`BODY_${8 + index}`, magnitude, Number(morph), 0));
        }
        if (val.expires_at !== undefined && val.is_expiry_countdown === true) add("EXPIRE", "", this.COUNTDOWN_EXPIRY_META_1, Math.floor(val.expires_at / this.MS_PER_SECOND));
        else if (val.expires_at !== undefined) add("EXPIRE", this._expiryText(val.expires_at), 0, 0);
        if (val.is_restored !== undefined) add("RESTORED", val.is_restored ? 1 : 0, 0, 0);
        addHeld("ANTIBIND", val.antibind);
        addHeld("ABILITY", val.ability);
        if (val.quality !== undefined) add("QUALITY", val.crafter_name === undefined ? this.NO_CRAFTER : val.crafter_name, val.quality, 0);
        if (val.hairtone_match !== undefined) add("HAIRTONE_MATCH", "", val.hairtone_match, this.HAIRTONE_META_2);
        addHeld("VALUE", val.stored_value ?? val.body_shape_name);
        for (const [name, value] of Object.entries(val.class_attributes ?? {})) add(name, value, 0, 0);
        return attributes.toSorted((a, b) => this._rank(a.name) - this._rank(b.name));
    }

    /**
     * the item as text, in what shows another char's worn items: class[NAME:value(meta1)<meta2>,...]; each suffix only when not 0, no attributes = no brackets
     * @param {object} val items.val
     * @param {string} category items.category
     * @param {number} classId the owner's class
     * @returns {string}
     */
    static text(val, category, classId) {
        const attributes = this.of(val, category, classId).map(({ name, value, meta1, meta2 }) => `${name}:${value}${meta1 ? `(${meta1})` : ""}${meta2 ? `<${meta2}>` : ""}`);
        return attributes.length === 0 ? val.item_class_key : `${val.item_class_key}[${attributes.join(",")}]`;
    }

    /** @param {object} val items.val @param {string} category items.category @returns {boolean} its colour sets show as COLOR_EX_n */
    static isDyed(val, category) {
        return val.color_sets !== undefined && (val.color_sets.length > 1 || this.DYE_CATEGORIES.includes(category));
    }

    /** the colours of the set in use, high << 24 | rgb @param {object} val items.val @returns {number[]} */
    static coloursInUse(val) {
        return this.wireColours(val.color_sets?.[val.color_set_idx ?? 0]);
    }

    /**
     * a stored set of 6 colours as it is; a set of 5 (stored before sets held 6): colour 6 = colour 5 when that is a "no colour"
     * (high byte 255), else 0
     * @param {number[]} [set] none = all no colour
     * @returns {number[]} high << 24 | rgb
     */
    static wireColours(set) {
        if (set?.length === this.WIRE_COLOURS) return set.map(colour => colour >>> 0);
        const five = (set ?? Array(this.WIRE_COLOURS - 1).fill(this.NO_COLOUR)).map(colour => colour >>> 0);
        return [...five, five[4] >>> 24 === 255 ? five[4] : 0];
    }

    /**
     * the stat lines of an enchant group's selected enchant (slot 2 when selected and filled, else slot 1)
     * @param {string[]} [slots] prefix_slots or suffix_slots
     * @param {number} [selected] prefix_idx or suffix_idx
     * @param {Map<string, object[]>} linesByEnchant the enchant lines by enchant_key
     * @returns {number}
     */
    static enchantLineCount(slots, selected, linesByEnchant) {
        const [slot1, slot2] = slots ?? [];
        const filled = slot => (slot === undefined || slot === null || slot === this.EMPTY_SLOT ? null : slot);
        const enchant = selected === 1 && filled(slot2) !== null ? slot2 : filled(slot1);
        return enchant === null ? 0 : linesByEnchant.get(enchant)?.length ?? 0;
    }

    /** @param {number | string} expiresAt unix ms @returns {bigint} the whole second in .NET ticks */
    static expiryTicks(expiresAt) {
        return this.ticksOfUnixMs(Math.floor(Number(expiresAt) / 1000) * 1000);
    }

    /** @param {number} unixMs @returns {bigint} .NET ticks */
    static ticksOfUnixMs(unixMs) {
        return this.UNIX_EPOCH_TICKS + BigInt(Math.round(unixMs)) * this.TICKS_PER_MS;
    }

    /** the class as the mailbox and its take message name it: class[EXPIRE:YYYY/MM/DD/h/m/s] when it expires, else class @param {object} val items.val @returns {string} */
    static classWithExpiry(val) {
        const itemClass = val.item_class_key ?? "";
        return val.expires_at === undefined || val.expires_at === null ? itemClass : `${itemClass}[EXPIRE:${this._expiryText(val.expires_at)}]`;
    }

    // "YYYY/MM/DD/h/m/s", the time unpadded
    static _expiryText(expiresAt) {
        const [date, time] = new Date(Number(expiresAt)).toISOString().slice(0, 19).split("T");
        return `${date.replaceAll("-", "/")}/${time.split(":").map(Number).join("/")}`;
    }

    static _rank(name) {
        const rank = this.ORDER.indexOf(name);
        if (rank >= 0) return rank;
        if (name.startsWith("BODY_")) return this.ORDER.indexOf("VALUE") - 0.5;
        return name.startsWith("TUNING_") ? this.ORDER.indexOf("TUNING_ORDER") + 0.5 : this.ORDER.length;
    }
}
