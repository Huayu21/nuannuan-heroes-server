insert into cfg_battles (quest_key, sectors) values
('quest_tomb_queen_equal_monarka', $json$
[
  {
    "sector_no": 1,
    "map_name": "13g",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_seiren_queen_monarka,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"-40 -2424 584\"\r\n\t\"angles\" \"0 335.5 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"56 1470 615\"\r\n\t\"angles\" \"0 269 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_seiren queen_monarka\"\r\n\t\"NPCTargetname\" \"32701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_seiren_queen_monarka\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_8_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "32701/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
