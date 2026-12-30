insert into cfg_battles (quest_key, sectors) values
('quest_s3_ep10_macha_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "ft_c",
    "landmark_name": null,
    "entity_scripts": [
      "",
      "{\r\n\t\"templateName\" \"npc_macha general\"\r\n\t\"NPCTargetname\" \"58701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_macha\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"boss_floor_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "58701/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
