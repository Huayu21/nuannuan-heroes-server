insert into cfg_battles (quest_key, sectors) values
('quest_special_siete_125', $json$
[
  {
    "sector_no": 1,
    "map_name": "4_04",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"boss_bgm,playsound,0,1,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_siete special\"\r\n\t\"NPCTargetname\" \"61201/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"boss_bgm,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_special_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_teleport_special_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_siete_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "61201/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
