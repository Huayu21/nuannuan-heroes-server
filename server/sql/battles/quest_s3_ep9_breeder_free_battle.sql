insert into cfg_battles (quest_key, sectors) values
('quest_s3_ep9_breeder_free_battle', $json$
[
  {
    "sector_no": 1,
    "map_name": "03_mboss_alice",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1-1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"trig_Cutscene_4,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_kalish\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1c,Enable,,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin fallenofficer\"\r\n\t\"NPCTargetname\" \"45101/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1-1,Add,1.0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin wild_breeder\"\r\n\t\"NPCTargetname\" \"45102/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_goblin_2,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"45103/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1-1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "45101/Target",
        "target_value": 4
      },
      {
        "target_name": "45102/Target",
        "target_value": 4
      },
      {
        "target_name": "45103/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "03_mboss_alice",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1-1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"trig_Cutscene_4,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_kalish\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1c,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point_2\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin fallenofficer\"\r\n\t\"NPCTargetname\" \"45104/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1-1,Add,1.0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin wild_breeder\"\r\n\t\"NPCTargetname\" \"45105/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_goblin_2,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"45106/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1-1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "45104/Target",
        "target_value": 4
      },
      {
        "target_name": "45105/Target",
        "target_value": 4
      },
      {
        "target_name": "45106/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
