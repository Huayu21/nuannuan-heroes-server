insert into cfg_battles (quest_key, sectors) values
('quest_desert_iset_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "15_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_boss_cam_havan\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnNumTouchingPlayersChanged\" \"severcommand_boss_cam_havan,command,cam_mode_large_boss 1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_teleport_bridge\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss_equal_havan\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_1,Enable,0,5,-1\"\r\n\t\"OnStartTouch\" \"bgm_havan,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_havan_start_3\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_raid_teleport\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_raid_teleport_assist2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"severcommand_telepathy_05,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_01,2,-1\"\r\n\t\"OnStartTouch\" \"severcommand_telepathy_06,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_02,9,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest_havan\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command_for_equalquest,command,force_start_touch_equal_teleport_havan,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_boss_equal_havan,Enable,force_start_touch_equal_teleport_havan,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_havan_start_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_1,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_iset return\"\r\n\t\"NPCTargetname\" \"29001/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_boss_2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"9999\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_havan,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
