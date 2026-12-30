insert into cfg_battles (quest_key, sectors) values
('quest_special_ridden_muspell', $json$
[
  {
    "sector_no": 1,
    "map_name": "16g_night",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_ogre_ridden_special,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_puppet_ogre_muspell_dark_special,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_ogre ridden_special\"\r\n\t\"NPCTargetname\" \"43201/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_ogre_ridden_special\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_16g_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_puppet_ogre muspell_dark_special\"\r\n\t\"NPCTargetname\" \"43202/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_puppet_ogre_muspell_dark_special\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_16g_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_muspell_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "43201/Target",
        "target_value": 4
      },
      {
        "target_name": "43202/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
