insert into cfg_battles (quest_key, sectors) values
('quest_weekly_raid_garvan', $json$
[
  {
    "sector_no": 1,
    "map_name": "w05",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_garvan\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_20,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_garvan general\"\r\n\t\"NPCTargetname\" \"61901/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_20\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "61901/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
