insert into cfg_battles (quest_key, sectors) values
('quest_s3_ep7_dullahan_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "3_23",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_boss,Enable,0,5,-1\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0.5,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"temp\"\r\n\t\"targetname\" \"BGM_boss\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"equal_quest\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command_for_euqalquest,command,force_start_equal_teleport,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_dullahan_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger1\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dullahan general\"\r\n\t\"NPCTargetname\" \"22668/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
