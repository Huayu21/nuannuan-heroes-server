export class WeaponEffect {
    static NONE = 98;
    static AUTO = 99;
    static OLD_LIMIT = 15;
    static ATK_LIMIT_OVER_EFFECT1 = 16;
    static ATK_LIMIT_OVER_EFFECT2 = 17;
    static ATK_LIMIT_OVER_EFFECT3 = 18;
    static ATK_LIMIT_OVER_EFFECT4 = 19;
    static ATK_LIMIT_OVER_EFFECT5 = 20;
    static ATK_LIMIT_OVER_WEAPON_LEVEL = 120;

    static fromAtkLimitOver(enhance, totalAtkLimitOver, weaponLevel) {
        if (weaponLevel >= WeaponEffect.ATK_LIMIT_OVER_WEAPON_LEVEL) {
            if (totalAtkLimitOver >= 13500) return WeaponEffect.ATK_LIMIT_OVER_EFFECT5;
            if (totalAtkLimitOver >= 11000) return WeaponEffect.ATK_LIMIT_OVER_EFFECT4;
            if (totalAtkLimitOver >= 8500) return WeaponEffect.ATK_LIMIT_OVER_EFFECT3;
            if (totalAtkLimitOver >= 6000) return WeaponEffect.ATK_LIMIT_OVER_EFFECT2;
            if (totalAtkLimitOver >= 3500) return WeaponEffect.ATK_LIMIT_OVER_EFFECT1;
            return WeaponEffect.OLD_LIMIT;
        }
        return enhance;
    }
}
