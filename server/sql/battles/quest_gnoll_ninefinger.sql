insert into cfg_battles (quest_key, sectors) values
('quest_gnoll_ninefinger', $json$
[
  {
    "sector_no": 1,
    "map_name": "04a",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage4_common\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"210.068 -2195.96 -0.186879\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_donge_a1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_donge_a1,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage4_common\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-1189.24 1561.46 256.288\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_donge_a2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_donge_a2,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_04a_way1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_way1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_tower1,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_04a_room1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_room1b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_room1c,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_building1,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter_04a_room1a\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"npc_template_maker_04a_room1d,Enable,,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_04a_room1e,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter_04a_room1b\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"ghostwall_04a_room1,Disable,,1.0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_04a_room1,PlaySound,,1,-1\"\r\n\t\"OnHitMax\" \"pm_act_abc_r2,ForceSpawn,,2,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_04a_way2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_way2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_way2b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_tower2,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_04a_room2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_room2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_room2b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04a_building2,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter_04a_room2a\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"npc_template_maker_04a_room2c,Enable,,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_04a_room2d,Enable,,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_04a_room2e,Enable,,0,-1\"\r\n\t\"OnHitMax\" \"bgm_04_boss,PlaySound,,0.5,1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp high\"\r\n\t\"NPCTargetname\" \"4201/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_donge_a1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_donge_a1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp high\"\r\n\t\"NPCTargetname\" \"4202/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_donge_a2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_donge_a2\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4203/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_way1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_way1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll towerer1\"\r\n\t\"NPCTargetname\" \"4204/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_tower1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_tower1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4205/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room1a,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll sentinel\"\r\n\t\"NPCTargetname\" \"4206/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room1a,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider black\"\r\n\t\"NPCTargetname\" \"4207/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room1a,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4208/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room1b,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider black\"\r\n\t\"NPCTargetname\" \"4209/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room1e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room1b,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll towerer1\"\r\n\t\"NPCTargetname\" \"4210/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_building1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_building1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npc_template_maker_04a_room1f,Enable,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4211/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room1f\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll sentinel\"\r\n\t\"NPCTargetname\" \"4212/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_way2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_way2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider black\"\r\n\t\"NPCTargetname\" \"4213/Target\"\r\n\t\"CurrentSpawnCount\" \"6\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_way2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_way2\"\r\n\t\"MaxNPCCount\" \"6\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll towerer1\"\r\n\t\"NPCTargetname\" \"4214/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_tower2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_tower2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npc_template_maker_04a_way2c,Enable,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll sentinel\"\r\n\t\"NPCTargetname\" \"4215/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_way2c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_way2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4216/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room2a,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll sentinel\"\r\n\t\"NPCTargetname\" \"4217/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter_04a_room2a,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4218/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll sentinel\"\r\n\t\"NPCTargetname\" \"4219/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll ninefinger\"\r\n\t\"NPCTargetname\" \"4220/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_04_boss,StopSound,,0.3,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll towerer1\"\r\n\t\"NPCTargetname\" \"4221/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_building2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04a_building2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"npc_template_maker_04a_room2f,Enable,,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"npc_template_maker_04a_room2g,Enable,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll warrior\"\r\n\t\"NPCTargetname\" \"4222/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2f\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll sentinel\"\r\n\t\"NPCTargetname\" \"4223/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04a_room2g\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "4201/Target",
        "target_value": 4
      },
      {
        "target_name": "4202/Target",
        "target_value": 4
      },
      {
        "target_name": "4203/Target",
        "target_value": 4
      },
      {
        "target_name": "4204/Target",
        "target_value": 4
      },
      {
        "target_name": "4205/Target",
        "target_value": 4
      },
      {
        "target_name": "4206/Target",
        "target_value": 4
      },
      {
        "target_name": "4207/Target",
        "target_value": 4
      },
      {
        "target_name": "4208/Target",
        "target_value": 4
      },
      {
        "target_name": "4209/Target",
        "target_value": 4
      },
      {
        "target_name": "4210/Target",
        "target_value": 4
      },
      {
        "target_name": "4211/Target",
        "target_value": 4
      },
      {
        "target_name": "4212/Target",
        "target_value": 4
      },
      {
        "target_name": "4213/Target",
        "target_value": 4
      },
      {
        "target_name": "4214/Target",
        "target_value": 4
      },
      {
        "target_name": "4215/Target",
        "target_value": 4
      },
      {
        "target_name": "4216/Target",
        "target_value": 4
      },
      {
        "target_name": "4217/Target",
        "target_value": 4
      },
      {
        "target_name": "4218/Target",
        "target_value": 4
      },
      {
        "target_name": "4219/Target",
        "target_value": 4
      },
      {
        "target_name": "4220/Target",
        "target_value": 4
      },
      {
        "target_name": "4221/Target",
        "target_value": 4
      },
      {
        "target_name": "4222/Target",
        "target_value": 4
      },
      {
        "target_name": "4223/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
