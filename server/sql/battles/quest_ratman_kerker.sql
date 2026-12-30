insert into cfg_battles (quest_key, sectors) values
('quest_ratman_kerker', $json$
[
  {
    "sector_no": 1,
    "map_name": "15m",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_racelevel_a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"spawn_point_racelevel_a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_racelevel_b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"spawn_point_racelevel_b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_racelevel_c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"spawn_point_racelevel_c,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_racelevel_d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"spawn_point_racelevel_d,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_racelevel_e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"spawn_point_racelevel_e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"random_box\"\r\n\t\"entityname\" \"ep2_randombox_round_1\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"115 13853 72\"\r\n\t\"spawnflags\" \"0\"\r\n\t\"spawntype\" \"0\"\r\n\t\"itemname\" \"randombox_racelevel_a\"\r\n\t\"boxgroup\" \"2\"\r\n\t\"boxnumber\" \"0\"\r\n\t\"boxweight\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"random_box\"\r\n\t\"entityname\" \"ep2_randombox_round_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"115 13853 72\"\r\n\t\"spawnflags\" \"0\"\r\n\t\"spawntype\" \"0\"\r\n\t\"itemname\" \"randombox_racelevel_b\"\r\n\t\"boxgroup\" \"2\"\r\n\t\"boxnumber\" \"0\"\r\n\t\"boxweight\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"random_box\"\r\n\t\"entityname\" \"ep2_randombox_round_3\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"115 13853 72\"\r\n\t\"spawnflags\" \"0\"\r\n\t\"spawntype\" \"0\"\r\n\t\"itemname\" \"randombox_racelevel_c\"\r\n\t\"boxgroup\" \"2\"\r\n\t\"boxnumber\" \"0\"\r\n\t\"boxweight\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"random_box\"\r\n\t\"entityname\" \"ep2_randombox_round_4\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"115 13853 72\"\r\n\t\"spawnflags\" \"0\"\r\n\t\"spawntype\" \"0\"\r\n\t\"itemname\" \"randombox_racelevel_d\"\r\n\t\"boxgroup\" \"2\"\r\n\t\"boxnumber\" \"0\"\r\n\t\"boxweight\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"random_box\"\r\n\t\"entityname\" \"randombox_racelevel_e\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"115 13853 72\"\r\n\t\"spawnflags\" \"0\"\r\n\t\"spawntype\" \"0\"\r\n\t\"itemname\" \"ep2_randombox_round_5\"\r\n\t\"boxgroup\" \"2\"\r\n\t\"boxnumber\" \"0\"\r\n\t\"boxweight\" \"0\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_runner runner_charles\"\r\n\t\"NPCTargetname\" \"10701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawn_point_racelevel_a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_racelevel_a\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"TargetPath\" \"path_npc_patrol_routeA_1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_runner runner_charles\"\r\n\t\"NPCTargetname\" \"10702/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawn_point_racelevel_b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_racelevel_b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"TargetPath\" \"path_npc_patrol_routeA_1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_runner runner_charles\"\r\n\t\"NPCTargetname\" \"10703/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawn_point_racelevel_c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_racelevel_c\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"TargetPath\" \"path_npc_patrol_routeA_1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_runner runner_charles\"\r\n\t\"NPCTargetname\" \"10704/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawn_point_racelevel_d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_racelevel_d\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"TargetPath\" \"path_npc_patrol_routeA_1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_runner runner_charles\"\r\n\t\"NPCTargetname\" \"10705/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawn_point_racelevel_e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_racelevel_e\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"TargetPath\" \"path_npc_patrol_routeA_1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_ratman kerker\"\r\n\t\"NPCTargetname\" \"10706/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_ratman_kerker\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"spawn_point_racelevel_e\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "10701/Target",
        "target_value": 4
      },
      {
        "target_name": "10702/Target",
        "target_value": 4
      },
      {
        "target_name": "10703/Target",
        "target_value": 4
      },
      {
        "target_name": "10704/Target",
        "target_value": 4
      },
      {
        "target_name": "10705/Target",
        "target_value": 4
      },
      {
        "target_name": "10706/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
