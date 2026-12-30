insert into cfg_battles (quest_key, sectors) values
('quest_yeti_sargamu', $json$
[
  {
    "sector_no": 1,
    "map_name": "06b",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_yeti_sargamu,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"164 -3212 -96.0472\"\r\n\t\"angles\" \"3.17137 331.942 0.473891\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"3136.64 -4261.22 280.091\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"2096 -3263.76 276.352\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_prop1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way1_prop,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"round_countdown_trigger\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way1b,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"trig_cutscene_2,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_1,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room_1,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"npc_template_maker_room1c,Enable,,2.0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_room1d,Enable,,2.0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_room1e,Enable,,2.0,-1\"\r\n\t\"OnHitMax\" \"bgm_mboss,PlaySound,,0.5,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp cave\"\r\n\t\"NPCTargetname\" \"5801/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way1_prop\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_1_prop\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold normal\"\r\n\t\"NPCTargetname\" \"5802/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold archer\"\r\n\t\"NPCTargetname\" \"5803/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold normal\"\r\n\t\"NPCTargetname\" \"5804/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_2\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold normal\"\r\n\t\"NPCTargetname\" \"5805/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold archer\"\r\n\t\"NPCTargetname\" \"5806/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold normal\"\r\n\t\"NPCTargetname\" \"5807/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold archer\"\r\n\t\"NPCTargetname\" \"5808/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_kobold smart\"\r\n\t\"NPCTargetname\" \"5809/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_yeti sargamu\"\r\n\t\"NPCTargetname\" \"5810/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_yeti_sargamu\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "5801/Target",
        "target_value": 4
      },
      {
        "target_name": "5802/Target",
        "target_value": 4
      },
      {
        "target_name": "5803/Target",
        "target_value": 4
      },
      {
        "target_name": "5804/Target",
        "target_value": 4
      },
      {
        "target_name": "5805/Target",
        "target_value": 4
      },
      {
        "target_name": "5806/Target",
        "target_value": 4
      },
      {
        "target_name": "5807/Target",
        "target_value": 4
      },
      {
        "target_name": "5808/Target",
        "target_value": 4
      },
      {
        "target_name": "5809/Target",
        "target_value": 4
      },
      {
        "target_name": "5810/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
