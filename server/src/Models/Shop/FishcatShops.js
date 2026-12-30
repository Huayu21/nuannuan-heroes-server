import { BlackWhiteColours } from "../Item/BlackWhiteColours.js";

// The shops Colhen's fish cat adds to its own: their ShopInfo rows (db3.js writes them into the built db3, which the
// client reads as well) and the NPC buttons that open them (NpcScripts FISHCAT). Every entry costs 0 gold; colours: -1 = none.
const NO_COLOR = -1;
const NO_COLORS = Object.freeze([NO_COLOR, NO_COLOR, NO_COLOR, NO_COLOR, NO_COLOR, NO_COLOR]);
const GEAR_COLORS = Object.freeze(BlackWhiteColours.colours());

export class FishcatShops {
    static PRICE_ITEM_CLASS = "gold";
    static PRICE = 0;
    static COUNT = 1;
    static CHARACTER_BIND = "False";

    /**
     * an entry's colours: the shop's colour on each channel the item has, none on the rest (an item without colours gets none)
     * @param {{ colors: readonly number[] }} shop @param {(channel: number) => boolean} hasChannel channel 0-based
     */
    static colorsOf(shop, hasChannel) {
        return shop.colors.map((color, channel) => (hasChannel(channel) ? color : NO_COLOR));
    }

    // the Roslyn avatar dye (empty: a colour is made from it) first, then the Taiwan boxes and packages that give avatar dyes (premium first)
    static DYE = Object.freeze({
        shopKey: "FISHCAT_DYE_Shop",
        colors: NO_COLORS,
        items: Object.freeze([
            "dye_empty_select_avatarcolor", "select_package_event_spring_box2_202204_zhtw", "select_package_avatar_dye_rare_202107_zhtw",
            "select_package_odong_rare_dye_201805_zhtw", "randomitem_titicore_special_dye_zhtw", "randomitem_avatar_dye_tw_1408",
            "select_package_event_spring_box1_202204_zhtw", "select_package_avatar_dye_20261020_tw", "select_package_avatar_dye_202107_zhtw",
            "select_package_avatar_dye_202201_zhtw", "select_package_avatar_dye_202308_zhtw", "select_package_avatar_dye_color_201912_zhtw",
            "randomitem_titicore_dye_avatar_201611_zhtw", "select_package_halloween_dye_202110_zhtw", "randomitem_dye_pink_2016_zhtw",
            "randomitem_titicore_dye_pink_zhtw", "select_package_golden_avartar_dye_202209_zhtw", "select_package_golden_beauty_dye_2201_cntw",
            "select_package_golden_dye_avatar_202009_zhtw", "select_package_golden_dye_avatar_2021_zhtw", "select_package_golden_dye_avatar_202109_zhtw",
            "randomitem_titicore_bunny_19event_zhtw", "randomitem_titicore_bunny_pong_zhtw", "randomitem_titicore_death_pong_201802_zhtw",
            "randomitem_titicore_death_pongE_201802_zhtw", "randomitem_titicore_durahan_19event_zhtw", "randomitem_titicore_durahan_pong_201707_zhtw",
            "randomitem_titicore_ice_pong_19event_zhtw", "randomitem_titicore_ice_pong_zhtw", "randomitem_titicore_regina_pong_201709_zhtw",
            "randomitem_titicore_regina_pongE_201709_zhtw", "randomitem_titicore_cherry_2017_avatar_dye_zhtw", "select_package_avatar_dye_202003_tw",
            "select_package_odong_dye_201805_zhtw", "select_package_cherry_avatar_dye_202203_zhtw", "randomitem_gamma1_tw_1411",
            "select_package_vivid_2205_cntw", "randomitem_black_white_dye_zhtw", "randomitem_heroes_dye_00_202110_zhtw",
            "randomitem_heroes_dye_00_202208_zhtw", "randomitem_heroes_dye_01_202110_zhtw", "randomitem_heroes_dye_01_202208_zhtw",
            "randomitem_heroes_dye_02_202110_zhtw", "randomitem_heroes_dye_02_202208_zhtw", "randomitem_heroes_dye_03_202110_zhtw",
            "randomitem_heroes_dye_03_202208_zhtw", "randomitem_heroes_dye_04_202110_zhtw", "randomitem_heroes_dye_04_202208_zhtw",
            "randomitem_heroes_dye_05_202110_zhtw", "randomitem_heroes_dye_05_202208_zhtw", "randomitem_heroes_dye_06_202110_zhtw",
            "randomitem_heroes_dye_06_202208_zhtw", "randomitem_heroes_dye_07_202110_zhtw", "randomitem_heroes_dye_07_202208_zhtw",
            "randomitem_heroes_dye_08_202110_zhtw", "randomitem_heroes_dye_08_202208_zhtw", "randomitem_heroes_dye_09_202110_zhtw",
            "randomitem_heroes_dye_09_202208_zhtw", "randomitem_heroes_dye_10_202110_zhtw", "randomitem_heroes_dye_10_202208_zhtw",
            "randomitem_heroes_dye_11_202110_zhtw", "randomitem_heroes_dye_11_202208_zhtw", "randomitem_heroes_dye_12_202110_zhtw",
            "randomitem_heroes_dye_12_202208_zhtw", "randomitem_heroes_dye_13_202110_zhtw", "randomitem_heroes_dye_13_202208_zhtw",
            "randomitem_heroes_dye_14_202110_zhtw", "randomitem_heroes_dye_14_202208_zhtw", "randomitem_heroes_dye_15_202110_zhtw",
            "randomitem_heroes_dye_15_202208_zhtw", "randomitem_heroes_dye_16_202110_zhtw", "randomitem_heroes_dye_16_202208_zhtw",
            "randomitem_heroes_dye_17_202110_zhtw", "randomitem_heroes_dye_17_202208_zhtw", "randomitem_heroes_dye_18_202110_zhtw",
            "randomitem_heroes_dye_18_202208_zhtw", "randomitem_heroes_dye_19_202208_zhtw", "randomitem_heroes_dye_19_202308_zhtw",
            "randomitem_heroes_dye_20_202308_zhtw", "randomitem_heroes_dye_21_202308_zhtw", "randomitem_heroes_dye_22_202308_zhtw",
            "randomitem_sorry_201804_zhtw",
        ]),
    });

    // the Taiwan select gachas (dimension orbs) that give avatar dyes and open without a key item (premium first)
    static SELECT_GACHA = Object.freeze({
        shopKey: "FISHCAT_SELECT_GACHA_Shop",
        colors: NO_COLORS,
        items: Object.freeze([
            "selectg_aura_crystal_202005_zhtw", "selectg_dark_crystal_201910_tw", "selectg_demon_crystal_201901_zhtw",
            "selectg_divine_crystal_201809_zhtw", "selectg_divine_crystal_E_201809_zhtw", "selectg_elegant_crystal_202004_zhtw",
            "selectg_holy_crystal_202004_tw", "selectg_knight_crystal_201904_zhtw", "selectg_new_crystal_201908_zhtw",
            "selectg_newyear_crystal_202001_tw", "selectg_shining_crystal_201811_zhtw", "selectg_summer_crystal_201807_zhtw",
            "selectg_summer_crystal_event_201807_zhtw", "selectg_winter_crystal_201912_tw", "selectg_crystal_202006_zhtw",
            "selectg_crystal_202007_zhtw", "selectg_crystal_202008_zhtw", "selectg_crystal_202009_zhtw",
            "selectg_crystal_202010_zhtw", "selectg_crystal_202011_zhtw", "selectg_crystal_202012_zhtw",
            "selectg_crystal_202101_zhtw", "selectg_crystal_202102_zhtw", "selectg_crystal_202103_zhtw",
            "selectg_crystal_202104_zhtw", "selectg_crystal_202105_zhtw", "selectg_crystal_202106_zhtw",
            "selectg_crystal_202107_zhtw", "selectg_crystal_202108_zhtw", "selectg_crystal_202109_zhtw",
            "selectg_crystal_202110_zhtw", "selectg_crystal_202111_zhtw", "selectg_crystal_202112_zhtw",
            "selectg_crystal_202201_zhtw", "selectg_crystal_202202_zhtw", "selectg_crystal_202203_zhtw",
            "selectg_crystal_202204_zhtw", "selectg_crystal_202205_zhtw", "selectg_crystal_202206_zhtw",
            "selectg_crystal_202207_zhtw", "selectg_crystal_202208_zhtw", "selectg_crystal_202209_zhtw",
            "selectg_crystal_202210_zhtw", "selectg_crystal_202211_zhtw", "selectg_crystal_202212_zhtw",
            "selectg_crystal_202301_zhtw", "selectg_crystal_202302_zhtw", "selectg_crystal_202303_zhtw",
            "selectg_crystal_202304_zhtw", "selectg_crystal_202305_zhtw", "selectg_crystal_202306_zhtw",
            "selectg_crystal_202307_zhtw", "selectg_crystal_202308_zhtw", "selectg_crystal_202309_zhtw",
            "selectg_crystal_202310_zhtw", "selectg_crystal_202311_zhtw", "selectg_crystal_202401_zhtw",
            "selectg_crystal_202402_zhtw", "selectg_crystal_202403_zhtw", "selectg_crystal_202404_zhtw",
            "selectg_crystal_202405_zhtw", "selectg_crystal_202406_zhtw", "selectg_crystal_202407_zhtw",
            "selectg_crystal_202408_zhtw", "selectg_crystal_202409_zhtw", "selectg_crystal_20240910_zhtw",
            "selectg_crystal_241015_zhtw", "selectg_crystal_241105_zhtw", "selectg_crystal_241210_zhtw",
            "selectg_crystal_241231_zhtw", "selectg_crystal_250121_zhtw", "selectg_crystal_250225_zhtw",
            "selectg_crystal_250325_zhtw", "selectg_crystal_250422_zhtw", "selectg_crystal_250520_zhtw",
            "selectg_crystal_250617_zhtw", "selectg_crystal_250715_zhtw", "selectg_crystal_250812_zhtw",
            "selectg_crystal_250909_zhtw", "selectg_crystal_250930_zhtw", "selectg_crystal_251021_zhtw",
            "selectg_crystal_251118_zhtw", "selectg_crystal_251216_zhtw", "selectg_crystal_260113_zhtw",
            "selectg_crystal_260210_zhtw", "selectg_crystal_260317_zhtw", "selectg_crystal_260414_zhtw",
            "selectg_eclipse_crystal_2312_zhtw", "selectg_recollection_crystal_2024_zhtw",
        ]),
    });

    // the top-grade gear of levels 125, 120 and 115: every weapon type, the off-hands, the plate armour, the accessories (with the
    // highest brooch, the highest statues and silver wheel, the complete insignia); then the
    // bracelet gems perfect / superior / high grade (high to low) of the diamond, the emerald, the ruby and the sapphire; then the spirit stones high
    // to low (high, middle, plain spirit stone), the awakening stones (top two grades) and the AP 10000 capsule; last the life
    // potion gift box, the material box, the hot spring powders, Roslyn's wings (once), the bless sailing stones (all, exp, ap, luck),
    // Lir's body and face gloss and the storage expansion ticket (no time limit); the superior weapon lure charm and the superior lure charm; the
    // 3-day HOME VIP and HOME VVIP (gift) tickets
    static EQUIPMENT = Object.freeze({
        shopKey: "FISHCAT_EQUIPMENT_Shop",
        colors: GEAR_COLORS,
        items: Object.freeze([
            "arc_eriu_6", "bastardsword_eriu_6", "battleaxe_eriu_6", "battleglaive_eriu_6", "blaster_eriu_6",
            "blute_eriu_6", "bow_eriu_6", "claymore_eriu_6", "crest_eriu_6", "crossgun_eriu_6",
            "draker_eriu_6", "dualblade_eriu_6", "dualknife_eriu_6", "dualspear_eriu_6", "dualsword_eriu_6",
            "greatsword_eriu_6", "longhammer_eriu_6", "hasta_eriu_6", "heavycannon_eriu_6", "katamadhar_eriu_6",
            "lance_eriu_6", "longblade_eriu_6", "longsword_eriu_6", "manarevolver_eriu_6", "orbis_eriu_6",
            "orientalblade_eriu_6", "phantomdagger_eriu_6", "pike_eriu_6", "pillar_eriu_6", "rapier_eriu_6",
            "scythe_eriu_6", "soulblade_eriu_6", "staff_eriu_6", "swordspear_eriu_6", "teide_eriu_6",
            "whip_eriu_6", "castlet_lv125_eriu", "grandtarge_eriu", "largeshield_eriu", "smallshield_eriu",
            "eriu_book_s4ep12", "foot_eriu_male_6", "hand_eriu_male_6", "head_eriu_male_6", "lower_eriu_male_6",
            "upper_eriu_male_6", "s4ep14_rare_belt", "bracelet_platinum_tarosHell_04", "bracelet_gold", "bracelet_silver",
            "s4ep13_rare_earring", "necklace_strangecat_onyx", "charm_weeklyraid_feather", "s4ep15_rare_ring1", "s4ep16_rare_ring2",
            "arc_uaithne_6", "bastardsword_uaithne_6", "battleaxe_uaithne_6", "battleglaive_uaithne_6", "blaster_uaithne_6",
            "blute_uaithne_6", "bow_uaithne_6", "claymore_uaithne_6", "crest_uaithne_6", "crossgun_uaithne_6",
            "draker_uaithne_6", "dualblade_uaithne_6", "dualknife_uaithne_6", "dualspear_uaithne_6", "dualsword_uaithne_6",
            "greatsword_uaithne_6", "longhammer_uaithne_6", "hasta_uaithne_6", "heavycannon_uaithne_6", "katamadhar_uaithne_6",
            "lance_uaithne_6", "longblade_uaithne_6", "longsword_uaithne_6", "manarevolver_uaithne_6", "orbis_uaithne_6",
            "orientalblade_uaithne_6", "phantomdagger_uaithne_6", "pike_uaithne_6", "pillar_uaithne_6", "rapier_uaithne_6",
            "scythe_uaithne_6", "soulblade_uaithne_6", "staff_uaithne_6", "swordspear_uaithne_6", "teide_uaithne_6",
            "whip_uaithne_6", "castlet_lv120_uaithne", "grandtarge_uaithne", "largeshield_uaithne", "smallshield_uaithne",
            "uaithne_book_s4ep9", "foot_uaithne_male_6", "hand_uaithne_male_6", "head_uaithne_male_6", "lower_uaithne_male_6",
            "upper_uaithne_male_6", "artifact_move_speed_Medusa_05", "artifact_vampiric_Medusa_05", "artifact_atk_up_Medusa_05", "artifact_sp_recovery_Medusa_05",
            "insignia_ep5_garvan_04",
            "s4ep10ex1_rare_belt", "s4ep10_rare_earring", "s4ep11_rare_ring1", "s4ep11_rare_ring2", "arc_orna",
            "bastardsword_orna", "battleaxe_orna", "battleglaive_orna", "blaster_orna", "blute_orna",
            "bow_orna", "claymore_orna", "crest_orna", "crossgun_orna", "draker_orna",
            "dualblade_orna", "dualknife_orna", "dualspear_orna", "dualsword_orna", "greatsword_orna",
            "longhammer_orna", "hasta_orna", "heavycannon_orna", "katamadhar_orna", "lance_orna",
            "longblade_orna", "longsword_orna", "manarevolver_orna", "orbis_orna", "orientalblade_orna",
            "phantomdagger_orna", "pike_orna", "pillar_orna", "rapier_orna", "scythe_orna",
            "soulblade_orna", "staff_orna", "swordspear_orna", "teide_orna", "whip_orna",
            "castlet_lv115_orna", "grandtarge_orna", "largeshield_orna", "smallshield_orna", "orna_book_s4ep7",
            "foot_orna_male", "hand_orna_male", "head_orna_male", "lower_orna_male", "upper_orna_male",
            "s4ep7ex2_rare_belt", "s4ep7ex1_rare_earring", "necklace_strangecat_shining", "rhod_ep2_EisenRitter_05","s4ep8_rare_ring_1",
            "s4ep8_rare_ring_2", "gemstone_diamond_rank1", "gemstone_diamond_rank2", "gemstone_diamond_rank3", "gemstone_emerald_rank1",
            "gemstone_emerald_rank2", "gemstone_emerald_rank3", "gemstone_ruby_rank1", "gemstone_ruby_rank2", "gemstone_ruby_rank3",
            "gemstone_sapphire_rank1", "gemstone_sapphire_rank2", "gemstone_sapphire_rank3", "spirit_injection_lvl3", "spirit_injection_lvl2",
            "spirit_injection_lvl1", "skillenhance_damage_factor_increase_lv6", "skillenhance_damage_factor_increase_lv5",
            "skillenhance_down_damage_increase_lv6", "skillenhance_down_damage_increase_lv5", "skillenhance_use_spgauge_decrease_lv6",
            "skillenhance_use_spgauge_decrease_lv5", "skillenhance_use_stamina_decrease_lv6", "skillenhance_use_stamina_decrease_lv5",
            "skillenhance_cooltime_decrease_lv5", "skillenhance_cooltime_decrease_lv4", "skillenhance_cooltime_large_decrease_lv5",
            "skillenhance_cooltime_large_decrease_lv4", "capsule_ap10000", "randomitem_life_potion_lvl4_gift_acc", "randomitem_event_lvl7box_kokr",
            "hotspring_powder_aroma_luck", "hotspring_powder_gerens", "teleport_scroll_once",
            "bless_sailing_all_coin", "bless_sailing_exp_coin", "bless_sailing_ap_coin", "bless_sailing_luck_coin",
            "cash_gloss_body_cosmetics", "cash_gloss_face_cosmetics", "warehouse_ticket_free", "epaulet_event_cat_202306_global",
            "awakening_def_potion_lvl3", "awakening_atk_potion_lvl3", "gm_stimulant_npc_damage", "gm_stimulant_npc_damage2", "weapon_stim_lvl3",
            "synthesis_rune_weapon_lvl2", "synthesis_rune_lvl2", "homecafe_bonus_day_gift[VALUE:3]", "account_homecafe_bonus_day_gift[VALUE:3]",
        ]),
    });

    static SHOPS = Object.freeze([FishcatShops.DYE, FishcatShops.SELECT_GACHA, FishcatShops.EQUIPMENT]);
}
