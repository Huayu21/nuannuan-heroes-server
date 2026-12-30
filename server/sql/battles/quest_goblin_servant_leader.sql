insert into cfg_battles (quest_key, sectors) values
('quest_goblin_servant_leader', $json$
[
  {
    "sector_no": 1,
    "map_name": "03a",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"round_countdown_trigger\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"ore_level1\"\r\n\t\"model\" \"models/prop/junk/unique_rock03.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-1422 1582 -59.2862\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage1_common\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-727.188 2652.38 89.9937\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_prop1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_prop1,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_1,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room1,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"OnHitMax\" \"removable_wall_1,Disable,,1.0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_room1,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_1,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room2b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_2,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter2-1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"npc_template_maker_room2c,Enable,,2.0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_room2d,Enable,,2.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter2-2\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"removable_wall_2,Disable,,1.0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_room_2,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_cutscene_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room3a,Enable,,13,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room3b,Enable,,13,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_3,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room_3,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_3\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_cutscene_1,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp normal\"\r\n\t\"NPCTargetname\" \"2801/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_prop1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_prop1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_jelly blood\"\r\n\t\"NPCTargetname\" \"2802/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"OnAllSpawnedDead\" \"npc_template_maker_room1b,Enable,,2.0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"2803/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"2804/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_jelly blood\"\r\n\t\"NPCTargetname\" \"2805/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter2-1,Add,1.0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"2806/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter2-1,Add,1.0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_jelly blood\"\r\n\t\"NPCTargetname\" \"2807/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter2-2,Add,1,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"2808/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_2\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter2-2,Add,1,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"2809/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room3a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_3\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant_leader\"\r\n\t\"NPCTargetname\" \"2810/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room3b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_servant_leader\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "2801/Target",
        "target_value": 4
      },
      {
        "target_name": "2802/Target",
        "target_value": 4
      },
      {
        "target_name": "2803/Target",
        "target_value": 4
      },
      {
        "target_name": "2804/Target",
        "target_value": 4
      },
      {
        "target_name": "2805/Target",
        "target_value": 4
      },
      {
        "target_name": "2806/Target",
        "target_value": 4
      },
      {
        "target_name": "2807/Target",
        "target_value": 4
      },
      {
        "target_name": "2808/Target",
        "target_value": 4
      },
      {
        "target_name": "2809/Target",
        "target_value": 4
      },
      {
        "target_name": "2810/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
