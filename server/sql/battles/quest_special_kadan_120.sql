insert into cfg_battles (quest_key, sectors) values
('quest_special_kadan_120', $json$
[
  {
    "sector_no": 1,
    "map_name": "12c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_kadan_barrier\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_kadanstart_01\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,1.5,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_kadan,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_teleport_shild,Enable,0,1.5,-1\"\r\n\t\"OnStartTouch\" \"trig_change_env,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_kadan_start,StopSound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_barrier\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_teleport_shild\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_change_env\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_telepathy_bunker\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_cutscene_kadanstart_01,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_kadan special\"\r\n\t\"NPCTargetname\" \"55901/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kadan\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_kadan,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_kadan_mad,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "55901/Target",
        "target_value": 3
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "12c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_kadan_barrier\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_kadanstart_01\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,1.5,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_kadan,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_teleport_shild,Enable,0,1.5,-1\"\r\n\t\"OnStartTouch\" \"trig_change_env,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_kadan_start,StopSound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_barrier\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_teleport_shild\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_change_env\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point_2\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_telepathy_bunker\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_cutscene_kadanstart_01,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_kadan special\"\r\n\t\"NPCTargetname\" \"55908/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kadan\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_kadan,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_kadan_mad,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
