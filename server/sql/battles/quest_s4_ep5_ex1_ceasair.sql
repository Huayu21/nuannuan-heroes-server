insert into cfg_battles (quest_key, sectors) values
('quest_s4_ep5_ex1_ceasair', $json$
[
  {
    "sector_no": 1,
    "map_name": "4_10",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_01\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_ceasair_give_holy_spear\"\r\n\t\"targetname\" \"trigger_ceasair_give_holy_spear_01\"\r\n\t\"spawnflags\" \"1\"\r\n\t\"wait\" \"1\"\r\n\t\"count\" \"1\"\r\n\t\"soundname\" \"UI.GetSubWeapon\"\r\n\t\"itemclass\" \"javelin_ceasair\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"TriggerOnlyFirstTouch\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_ceasair_give_holy_spear\"\r\n\t\"targetname\" \"trigger_ceasair_give_holy_spear_02\"\r\n\t\"spawnflags\" \"1\"\r\n\t\"wait\" \"1\"\r\n\t\"count\" \"1\"\r\n\t\"soundname\" \"UI.GetSubWeapon\"\r\n\t\"itemclass\" \"javelin_ceasair\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"TriggerOnlyFirstTouch\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_ceasair_give_holy_spear\"\r\n\t\"targetname\" \"trigger_ceasair_give_holy_spear_03\"\r\n\t\"spawnflags\" \"1\"\r\n\t\"wait\" \"1\"\r\n\t\"count\" \"1\"\r\n\t\"soundname\" \"UI.GetSubWeapon\"\r\n\t\"itemclass\" \"javelin_ceasair\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"TriggerOnlyFirstTouch\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_ceasair_give_holy_spear\"\r\n\t\"targetname\" \"trigger_ceasair_give_holy_spear_04\"\r\n\t\"spawnflags\" \"1\"\r\n\t\"wait\" \"1\"\r\n\t\"count\" \"1\"\r\n\t\"soundname\" \"UI.GetSubWeapon\"\r\n\t\"itemclass\" \"javelin_ceasair\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"TriggerOnlyFirstTouch\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_ceasair_give_holy_spear\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_ceasair_give_holy_spear_01,In,0,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_ceasair_give_holy_spear_02,In,0,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_ceasair_give_holy_spear_03,In,0,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_ceasair_give_holy_spear_04,In,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_29,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"boss_bgm,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"boss_wall,command,force_start_touch trig_lock_wall_boss,0,-1\"\r\n\t\"OnStartTouch\" \"teleport_trig_assist_boss,Enable,force_start_touch trig_lock_wall_boss,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"teleport_trig_assist_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_teleport\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"command_open,command,force_start_touch area_c,2,-1\"\r\n\t\"OnStartTouch\" \"command,command,force_start_touch opendoor_tr,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_ceasair general\"\r\n\t\"NPCTargetname\" \"22287/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_29\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"boss_bgm,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "22287/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
