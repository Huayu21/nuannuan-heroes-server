insert into cfg_battles (quest_key, sectors) values
('quest_ancient_bear_125_ds', $json$
[
  {
    "sector_no": 1,
    "map_name": "02_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"1408 -2896.2 9.78747\"\r\n\t\"angles\" \"-0.820292 191.939 0.889533\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"1640.82 -1134.1 6.61469\"\r\n\t\"angles\" \"6.87453 237.166 -2.86452\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"1902.51 -1065.07 4.42877\"\r\n\t\"angles\" \"-0.820292 221.939 0.889533\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"OnHitMax\" \"bgm_boss,StopSound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_9\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_bear ancient_ds\"\r\n\t\"NPCTargetname\" \"59601/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"DropItem\" \"1\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold normal\"\r\n\t\"NPCTargetname\" \"59602/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"DropItem\" \"1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "59601/Target",
        "target_value": 4
      },
      {
        "target_name": "59602/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "02_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"1408 -2896.2 9.78747\"\r\n\t\"angles\" \"-0.820292 191.939 0.889533\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"1640.82 -1134.1 6.61469\"\r\n\t\"angles\" \"6.87453 237.166 -2.86452\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"1902.51 -1065.07 4.42877\"\r\n\t\"angles\" \"-0.820292 221.939 0.889533\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"OnHitMax\" \"bgm_boss,StopSound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_9\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_bear ancient_ds\"\r\n\t\"NPCTargetname\" \"59603/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"DropItem\" \"1\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold normal\"\r\n\t\"NPCTargetname\" \"59604/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"DropItem\" \"1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "59603/Target",
        "target_value": 4
      },
      {
        "target_name": "59604/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
