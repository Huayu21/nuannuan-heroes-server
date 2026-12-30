insert into cfg_battles (quest_key, sectors) values
('quest_suicide_brigit', $json$
[
  {
    "sector_no": 1,
    "map_name": "w_boss03",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"quest_fade_in\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"story_fade_in\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"spawnpoint_brigit,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"pause\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_start_story\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_start_story\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"story_before_battle\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_npc_marrec\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_brigit general\"\r\n\t\"NPCTargetname\" \"20392/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"spawnpoint_brigit\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_brigit\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"1\"\r\n\t\"OnAllSpawnedDead\" \"bgm,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "20392/Target",
        "target_value": 1
      }
    ]
  }
]
$json$);
