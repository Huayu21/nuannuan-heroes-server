insert into cfg_battles (quest_key, sectors) values
('quest_dragon_ancient_bugeikloth_event', $json$
[
  {
    "sector_no": 1,
    "map_name": "12b",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"info_npc_spawn_destination,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_buigeikloth,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_04,command,telepathy_add_msg tutorial Heroes_Message_Ds_Bugeikloth_Tutorial_Ice_Cube   ,1,-1\"\r\n\t\"OnStartTouch\" \"trigger_assist_start,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"tigger_scene_start\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_start_tutorial\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"ghostwall_2,Disable,,0,1\"\r\n\t\"OnStartTouch\" \"clintcommand_single_1,command,cam_mode_large_boss 1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_05,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_01,2,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_06,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_02,9,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_assist_start\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"dragon_left_count\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"tigger_CS_bugei_start,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dragon ancient_bugeikloth\"\r\n\t\"NPCTargetname\" \"34501/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"info_npc_spawn_destination\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_buigeikloth\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_buigeikloth,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "34501/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "12b",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"info_npc_spawn_destination,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_buigeikloth,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_04,command,telepathy_add_msg tutorial Heroes_Message_Ds_Bugeikloth_Tutorial_Ice_Cube   ,1,-1\"\r\n\t\"OnStartTouch\" \"trigger_assist_start,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"tigger_scene_start\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_start_tutorial\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"ghostwall_2,Disable,,0,1\"\r\n\t\"OnStartTouch\" \"clintcommand_single_1,command,cam_mode_large_boss 1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_05,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_01,2,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_06,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_02,9,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_assist_start\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"dragon_left_count\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"tigger_CS_bugei_start,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point_2\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dragon ancient_bugeikloth\"\r\n\t\"NPCTargetname\" \"34502/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"info_npc_spawn_destination\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_buigeikloth\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_buigeikloth,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "34502/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
