insert into cfg_battles (quest_key, sectors) values
('quest_event_halloween_dream_2014', $json$
[
  {
    "sector_no": 1,
    "map_name": "event_halloween_dream",
    "landmark_name": null,
    "entity_scripts": [
      "",
      "{\r\n\t\"templateName\" \"npc_kobold ghost_pumpkin\"\r\n\t\"NPCTargetname\" \"18001/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_kobold\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_skip_cutscene\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "18001/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
