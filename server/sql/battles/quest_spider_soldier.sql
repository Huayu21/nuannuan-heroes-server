insert into cfg_battles (quest_key, sectors) values
('quest_spider_soldier', $json$
[
  {
    "sector_no": 1,
    "map_name": "05_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_farming\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"erg_s4ep1_farming\"\r\n\t\"model\" \"models/objects/misc/unique_pot.mdl\"\r\n\t\"origin\" \"1060 2532 24\"\r\n\t\"spawnflags\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_4\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_mboss_troll,playsound,0,6,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_troll klaus_farming_04\"\r\n\t\"NPCTargetname\" \"4901/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss_troll,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider soldier_black\"\r\n\t\"NPCTargetname\" \"4902/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_spider_soldier_black\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider soldier_white\"\r\n\t\"NPCTargetname\" \"4903/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_spider_soldier_white\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider soldier_red\"\r\n\t\"NPCTargetname\" \"4904/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_spider_soldier_red\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider soldier_stripewhite\"\r\n\t\"NPCTargetname\" \"4905/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_spider_soldier_stripewhite\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider soldier_normal\"\r\n\t\"NPCTargetname\" \"4906/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_spider_soldier_normal\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "4901/Target",
        "target_value": 4
      },
      {
        "target_name": "4902/Target",
        "target_value": 4
      },
      {
        "target_name": "4903/Target",
        "target_value": 4
      },
      {
        "target_name": "4904/Target",
        "target_value": 4
      },
      {
        "target_name": "4905/Target",
        "target_value": 4
      },
      {
        "target_name": "4906/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
