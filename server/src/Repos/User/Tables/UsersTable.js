// one row of users
export class UsersTable {
    /** @type {number} */ id;
    /** @type {string} */ sn;
    /** @type {bigint} */ family_id;
    /** @type {string | null} */ family_name;
    /** @type {string | null} */ second_password;
    /** @type {bigint} */ wallet_gold;
    /** @type {bigint} */ nexon_cash;
    /** @type {bigint} */ gold_2nd;
    /** @type {bigint} */ payment_mileage;
    /** @type {number} */ expedition_level;
    /** @type {bigint} */ expedition_exp;
    /** @type {number} */ relic_points;
    /** @type {number} */ relic_points_today;
    /** @type {bigint} */ created_at; // unix ms
    /** @type {bigint | null} */ last_login_at; // unix ms, null = never
    /** @type {bigint | null} */ returned_at; // unix ms the return state began, null = never
    /** @type {number} */ cafe_type;
}
