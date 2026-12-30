/*
 * Plain names <-> ids, one enum class per id range. The tables store the ids (ints); code uses the names to read and write them.
 */
class IdEnum {
    static idOf(name) {
        return this[name];
    }

    static nameOf(id) {
        return Object.keys(this).find(name => this[name] === id);
    }

    static get names() {
        return Object.keys(this);
    }
}

// equip part; name = column prefix (<name>_item_id). eye_color / skin_color hold no items (db3 has none): skin and eye are
// values of the body
export class EquipPart extends IdEnum {
    static right_hand = 1;
    static left_hand = 2;
    static sub_weapon = 3;
    static head = 4;
    static upper = 5;
    static lower = 6;
    static hand = 7;
    static leg = 8;
    static rhod = 9;
    static insignia = 10;
    static right_finger = 11;
    static left_finger = 12;
    static earring = 13;
    static belt = 14;
    static charm = 15;
    static artifact = 16;
    static right_wrist = 17;
    static left_wrist = 18;
    static necklace = 19;
    static hair = 21;
    static eyebrow = 22;
    static eye_color = 23;
    static scar = 24;
    static face_painting = 25;
    static body_painting = 26;
    static body = 27;
    static make_up = 28;
    static skin_color = 29;
    static inner = 30;
    static badge = 31;
    static epaulet_a = 32;
    static epaulet_b = 33;
    static lens = 34;
    static avatar_head = 54;
    static avatar_upper = 55;
    static avatar_lower = 56;
    static avatar_hand = 57;
    static avatar_leg = 58;
    static avatar_weapon = 59;
    static avatar_rear = 60;
    static avatar_tail = 61;
    static avatar_sub_weapon = 62;
    static spirit = 63;

    // the parts an equipment set switches (equip_sets columns)
    static get setNames() {
        return this.names.filter(name => this[name] <= 19);
    }
}
