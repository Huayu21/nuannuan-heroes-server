insert into cfg_battles (quest_key, sectors) values
('quest_dragon_elculous', $json$
[
  {
    "sector_no": 1,
    "map_name": "12c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_spawn_point_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_1,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_telepathy_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_07,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Dragon_Crash_01,1,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_08,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Dragon_Crash_02,10,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_telepathy_tutorial\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"ghostwall_1,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,cam_mode_large_boss 1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_telepathy_bunker\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnNumTouchingPlayersChanged\" \"clintcommand_telepathy_00,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Construction_Bunker_01,1,-1\"\r\n\t\"OnNumTouchingPlayersChanged\" \"clintcommand_telepathy_01,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Construction_Bunker_02,10,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_telepathy_puddle\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_04,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Puddle_Fillup_01,1,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_05,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Puddle_Fillup_02,10,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_06,command,telepathy_add_msg tutorial Heroes_Message_Ds_Elculous_Tutorial_Puddle_Fillup_03,19,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_elclousstart_01\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dragon elculous_play\"\r\n\t\"NPCTargetname\" \"8210/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_spawn_point_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_1,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "8210/Target",
        "target_value": 3
      }
    ]
  }
]
$json$);
