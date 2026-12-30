insert into cfg_battles (quest_key, sectors) values
('quest_gstar2008_chieftain', $json$
[
  {
    "sector_no": 1,
    "map_name": "01_mboss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock03.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-728 -932 1.29561\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-772 -883.249 1.66058\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"targetname\" \"trig_room_2\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"cutscene_trigger_1\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"targetname\" \"trig_room_3\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"func_clip\"\r\n\t\"targetname\" \"pc_clip_1\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"id\" \"360664\"\r\n\t\"classname\" \"npc_gnoll\"\r\n\t\"angles\" \"0 180 0\"\r\n\t\"targetname\" \"actor_gnoll\"\r\n\t\"renderfx\" \"0\"\r\n\t\"rendermode\" \"0\"\r\n\t\"renderamt\" \"255\"\r\n\t\"rendercolor\" \"255 255 255\"\r\n\t\"disablereceiveshadows\" \"0\"\r\n\t\"disableshadows\" \"0\"\r\n\t\"ExcludeAutoTargeting\" \"0\"\r\n\t\"ExcludeEyeTarget\" \"0\"\r\n\t\"hintlimiting\" \"0\"\r\n\t\"sleepstate\" \"0\"\r\n\t\"wakeradius\" \"0\"\r\n\t\"wakesquad\" \"0\"\r\n\t\"physdamagescale\" \"1.0\"\r\n\t\"skin\" \"0\"\r\n\t\"variation\" \"chieftain\"\r\n\t\"spawnflags\" \"98308\"\r\n\t\"origin\" \"559 11 89\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage1_ultra_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-1286.04 -267 438\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage1_ultra_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-346.035 657.174 351.957\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_4\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_1b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_1c,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_1d,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss,PlaySound,,0,-1\"\r\n\t\"OnStartTouch\" \"removable wall,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_1f,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable wall,Enable,,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll chieftain\"\r\n\t\"NPCTargetname\" \"13101/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_midboss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll veteran\"\r\n\t\"NPCTargetname\" \"13102/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_range_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll normal\"\r\n\t\"NPCTargetname\" \"13103/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_melee_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll ranger\"\r\n\t\"NPCTargetname\" \"13104/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_melee_1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll veteran\"\r\n\t\"NPCTargetname\" \"13105/Target\"\r\n\t\"CurrentSpawnCount\" \"5\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_1f\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_melee_1\"\r\n\t\"MaxNPCCount\" \"5\"\r\n\t\"MaxLiveChildren\" \"5\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"trig_room_3,Enable,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "13101/Target",
        "target_value": 4
      },
      {
        "target_name": "13102/Target",
        "target_value": 4
      },
      {
        "target_name": "13103/Target",
        "target_value": 4
      },
      {
        "target_name": "13104/Target",
        "target_value": 4
      },
      {
        "target_name": "13105/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
