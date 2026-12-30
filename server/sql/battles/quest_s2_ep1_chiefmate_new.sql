insert into cfg_battles (quest_key, sectors) values
('quest_s2_ep1_chiefmate_new', $json$
[
  {
    "sector_no": 1,
    "map_name": "13_mboss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_pirate_chiefmate,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ore_s2ep1\"\r\n\t\"model\" \"models/objects/misc/unique_box01.mdl\"\r\n\t\"origin\" \"453 8 140\"\r\n\t\"angles\" \"0.129859 358.727 -1.37867\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"8 -552 177\"\r\n\t\"angles\" \"2.99897 88.4979 -0.0786037\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"8 -552 177\"\r\n\t\"angles\" \"2.99897 88.4979 -0.0786037\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate chiefmate\"\r\n\t\"NPCTargetname\" \"39701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_pirate_chiefmate\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_5_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "39701/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
