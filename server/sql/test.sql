do $$
declare
    -- the chars this file changes, by name
    lumielle_id bigint := (select id from chars where char_name = 'Lumielle');
    lynn_id bigint := (select id from chars where char_name = 'Lynn');
    stardust_id bigint := (select id from chars where char_name = '塵星語');
begin

delete from chars_has_skills where char_id = stardust_id and skill_key = 'skill_life_flare';
delete from chars_has_skills where char_id = lynn_id and skill_key = 'skill_pvp_esmove_lynn';
delete from chars_has_skills where char_id = lynn_id and skill_key = 'skill_critical_hit';

insert into cfg_localized_texts (text_key, tw, en, cn, sort_order) values
('HEROES_ITEM_NAME_TOY1', '母豬專用調教棒-33型', 'Sow Training Rod - Type 33', '母猪专用调教棒-33型', 1000001),
('HEROES_ITEM_DESC_TOY1', 'O多多上團購買來的專門調教母豬的玩具。\n採用2nm製程、3D堆疊的粗糙顆粒、將母豬的肉穴改造成緊緻蜿蜒的三螺旋齒狀肉紋\n激發出母豬潛藏的吸吮技術、無數肉球小穴敏感刺激著使用者。\n', 'A toy for training sows, bought from O-duoduo''s group buy.\nBuilt on a 2nm process with 3D-stacked coarse beads; it reshapes the sow''s flesh tunnel into a tight, winding triple-spiral ridged texture.\nDraws out the sow''s hidden sucking technique, countless fleshy beads teasing the user''s most sensitive spots.\n', 'O多多上团购买来的专门调教母猪的玩具。\n采用2nm制程、3D堆叠的粗糙颗粒、将母猪的肉穴改造成紧致蜿蜒的三螺旋齿状肉纹\n激发出母猪潜藏的吮吸技术、无数肉球小穴敏感刺激着使用者。\n', 1000002);

with i as (
    insert into items (category, val) values
    ('AVATAR_TAIL', '{"item_class_key":"toy1","quantity":1,"is_bound":false,"durability":10000,"durability_max":10000,"look":1627,"color_sets":[[16760831,16734615,16734615,0,0]],"color_set_idx":0}')
    returning id
)
insert into chars_has_items (item_id, char_id, tab_no, slot_idx)
select id, lumielle_id, 80, 48 from i;

with i as (
    insert into items (category, val) values
    ('AVATAR_TAIL', '{"item_class_key":"toy1","quantity":1,"is_bound":false,"durability":10000,"durability_max":10000,"look":1627,"color_sets":[[16760831,16734615,16734615,0,0]],"color_set_idx":0}')
    returning id
), c as (
    insert into chars_has_items (item_id, char_id, tab_no, slot_idx)
    select id, stardust_id, 80, 95 from i
    returning item_id
)
update chars set avatar_tail_item_id = (select item_id from c) where id = stardust_id;

with i as (
    insert into items (category, val) values
    ('CASHITEM', '{"item_class_key":"dye_empty_select_avatarcolor_event","quantity":100,"is_bound":false}'),
    ('CASHITEM', '{"item_class_key":"dye_empty_avatar_avatarcolor","quantity":100,"is_bound":false}'),
    ('CASHITEM', '{"item_class_key":"teleport_scroll_once","quantity":100,"is_bound":false}'),
    ('CASHITEM', '{"item_class_key":"cash_dye_clear_straw_gift","quantity":100,"is_bound":false}'),
    ('CASHITEM', '{"item_class_key":"select_package_newera_box_2103_zhtw","quantity":100,"is_bound":false}'),
    ('CASHITEM', '{"item_class_key":"randomitem_event_newera_box_01_1912","quantity":100,"is_bound":false}')
    returning id, val
)
insert into chars_has_items (item_id, char_id, tab_no, slot_idx)
select id, lumielle_id, 100, case val::jsonb->>'item_class_key'
    when 'dye_empty_select_avatarcolor_event' then 8
    when 'dye_empty_avatar_avatarcolor' then 9
    when 'teleport_scroll_once' then 10
    when 'cash_dye_clear_straw_gift' then 11
    when 'select_package_newera_box_2103_zhtw' then 12
    else 13
end from i;

-- 001: the storylines that unlock enhance (geren_better), enchant (S5NT_24_bryn_enchant), spirit injection
-- (S2E01_ADD_bithek_business) and its slot (S2E01_ADD_bithek_business_slot) finished, listed as the
-- login lists a finished one: no phase, state 1, no goal
update chars_has_storylines set phase = null, story_state = 1, goal_text_key = null
where char_id = lumielle_id
    and storyline_key in ('geren_better', 'S5NT_24_bryn_enchant', 'S2E01_ADD_bithek_business', 'S2E01_ADD_bithek_business_slot');

-- 001: the two quick-bulk boxes, fixed contents (QuickBulkRandomItemRecipeInfo_Client):
-- RandomItemID 27 = life_potion_lvl4[BIND:1] x10, RandomItemID 25 = iron_ore / cloth / skin_lvl7 and gathering_orb_lvl4
-- [BIND:1] x10 each; cash bag (Storage 2) slots 14-15
with seed(slot_idx, category, val) as (values
    (14, 'ETC', '{"item_class_key":"randomitem_life_potion_lvl4_gift_acc","quantity":100,"is_bound":false}'),
    (15, 'RAREITEM', '{"item_class_key":"randomitem_event_lvl7box_kokr","quantity":100,"is_bound":false}')
), s as (
    select nextval(pg_get_serial_sequence('items', 'id')) id, slot_idx, category, val from seed
), i as (
    insert into items (id, category, val) select id, category, val from s
    returning id
)
insert into chars_has_items (item_id, char_id, tab_no, slot_idx)
select s.id, lumielle_id, 100, s.slot_idx from s join i on i.id = s.id;

end
$$;
