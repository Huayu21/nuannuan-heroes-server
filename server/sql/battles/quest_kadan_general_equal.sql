insert into cfg_battles (quest_key, sectors) values
('quest_kadan_general_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "12c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_kadan_barrier\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_kadanstart_01\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,5,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_kadan,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_teleport_shild,Enable,0,5.5,-1\"\r\n\t\"OnStartTouch\" \"trig_change_env,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_kadan_start,StopSound,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_barrier\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_teleport_shild\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_change_env\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"equal_quest_kadan\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command_for_equalquest,command,force_start_touch_equal_teleport,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_boss,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_kadan general\"\r\n\t\"NPCTargetname\" \"14431/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kadan\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_kadan,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_kadan_mad,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
