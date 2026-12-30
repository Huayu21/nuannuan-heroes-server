insert into cfg_battles (quest_key, sectors) values
('quest_totalwar_01_ds', $json$
[
  {
    "sector_no": 1,
    "map_name": "totalwar_01",
    "landmark_name": null,
    "entity_scripts": [
      "",
      "{\r\n\t\"templateName\" \"npc_ogre combat_shakal_totalwar\"\r\n\t\"NPCTargetname\" \"53701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_ogre\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"sub_boss_hob\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "53701/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
