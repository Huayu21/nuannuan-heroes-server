insert into cfg_battles (quest_key, sectors) values
('quest_dragon_ancient_siglint_event', $json$
[
  {
    "sector_no": 1,
    "map_name": "12a",
    "landmark_name": null,
    "entity_scripts": [
      "",
      "{\r\n\t\"templateName\" \"npc_dragon ancient_siglint\"\r\n\t\"NPCTargetname\" \"34401/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_dragon\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"spawnpoint_siglint\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_skip_cutscene\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"tigger_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "34401/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
