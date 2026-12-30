insert into cfg_battles (quest_key, sectors) values
('quest_giant_spider_laghodessa_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "05_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room_1a,Enable,,5,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equal\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_cutscene_4,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_giant_spider laghodessa\"\r\n\t\"NPCTargetname\" \"27302/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnSpawnedDead\" \"music_bgm1,StopSound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
