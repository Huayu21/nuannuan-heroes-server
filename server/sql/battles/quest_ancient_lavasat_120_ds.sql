insert into cfg_battles (quest_key, sectors) values
('quest_ancient_lavasat_120_ds', $json$
[
  {
    "sector_no": 1,
    "map_name": "17c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_announce\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"command_server,command,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"spawnpoint_lavasat_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_bgm_for_assist,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_bgm_for_assist\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"bgm_s2ep4_1_theothers,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_bgm_for_assist,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"spawnpoint_lavasat_1,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_lavasat general_ds\"\r\n\t\"NPCTargetname\" \"56501/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawnpoint_lavasat_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_lavasat_2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"9999\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnSpawnedDead\" \"bgm_s2ep4_1_theothers,stopsound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lavasat general_prelude\"\r\n\t\"NPCTargetname\" \"56502/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawnpoint_lavasat_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_lavasat_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"9999\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnSpawnedDead\" \"bgm_s2ep4_1_theothers,stopsound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "56501/Target",
        "target_value": 4
      },
      {
        "target_name": "56502/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "17c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_announce\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"command_server,command,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"spawnpoint_lavasat_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_bgm_for_assist,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_bgm_for_assist\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"bgm_s2ep4_1_theothers,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_bgm_for_assist,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"spawnpoint_lavasat_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"teleport_point_enable,command,force_start_touch trig_teleport_01,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_lavasat general_ds\"\r\n\t\"NPCTargetname\" \"56503/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawnpoint_lavasat_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_lavasat_2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"9999\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnSpawnedDead\" \"bgm_s2ep4_1_theothers,stopsound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lavasat general_prelude\"\r\n\t\"NPCTargetname\" \"56504/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawnpoint_lavasat_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_lavasat_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"9999\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnSpawnedDead\" \"bgm_s2ep4_1_theothers,stopsound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "56503/Target",
        "target_value": 4
      },
      {
        "target_name": "56504/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
