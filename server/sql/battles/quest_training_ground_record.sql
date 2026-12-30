insert into cfg_battles (quest_key, sectors) values
('quest_training_ground_record', $json$
[
  {
    "sector_no": 1,
    "map_name": "lobby_dps",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_spawn\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"command_01,command,telepathy_add_msg tutorial Heroes_Message_training_ground_record_01,0,-1\"\r\n\t\"OnStartTouch\" \"command_02,command,telepathy_add_msg tutorial Heroes_Message_training_ground_record_02,8,-1\"\r\n\t\"OnStartTouch\" \"command_03,command,telepathy_add_msg tutorial Heroes_Message_training_ground_record_03,15,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_spawn_multi\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_9,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_puppet_goblin dps\"\r\n\t\"NPCTargetname\" \"21208/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_puppet_goblin dps\"\r\n\t\"NPCTargetname\" \"21211/Target\"\r\n\t\"CurrentSpawnCount\" \"1000\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_multi\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn\"\r\n\t\"MaxNPCCount\" \"1000\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
