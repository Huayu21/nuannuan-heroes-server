insert into cfg_battles (quest_key, sectors) values
('quest_s3_ep9_greed_free_battle_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "3_26k",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equal\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,5,-1\"\r\n\t\"OnStartTouch\" \"command_lock_3,command,force_start_touch trig_lock_3,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command_for_equalquest,command,force_start_touch equal_teleport,0,-1\"\r\n\t\"OnStartTouch\" \"command_lock_equal,command,force_start_touch trig_lock_equal,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_greed_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin wild_greed\"\r\n\t\"NPCTargetname\" \"22705/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss,stopsound,0,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
