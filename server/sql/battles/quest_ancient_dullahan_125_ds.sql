insert into cfg_battles (quest_key, sectors) values
('quest_ancient_dullahan_125_ds', $json$
[
  {
    "sector_no": 1,
    "map_name": "3_23",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"command_for_assist,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_01,2,-1\"\r\n\t\"OnStartTouch\" \"command_for_assist,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_02,9,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dullahan ancient_ds\"\r\n\t\"NPCTargetname\" \"59701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "59701/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "3_23",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"temp\"\r\n\t\"targetname\" \"BGM_boss\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"teleport_point_enable,command,force_start_touch trig_teleport_01,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dullahan ancient_ds\"\r\n\t\"NPCTargetname\" \"59704/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "59704/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
