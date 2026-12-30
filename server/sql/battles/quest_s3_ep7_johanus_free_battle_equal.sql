insert into cfg_battles (quest_key, sectors) values
('quest_s3_ep7_johanus_free_battle_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "3_22h_mboss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command_lock_4,command,force_start_touch trig_lock_4,0,-1\"\r\n\t\"OnStartTouch\" \"trig_equalquest_boss_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"command_for_equalquest,command,force_start_touch teleport_equalquest,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_johanus_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_lock_5\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest_boss_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_42,Enable,0,5,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze johanus\"\r\n\t\"NPCTargetname\" \"18900/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_42\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_4_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,stopsound,force_start_touch trig_lock_break_4,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
