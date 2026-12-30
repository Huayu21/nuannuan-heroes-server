insert into cfg_battles (quest_key, sectors) values
('quest_s3_ep4_03', $json$
[
  {
    "sector_no": 1,
    "map_name": "3_14",
    "landmark_name": null,
    "entity_scripts": [
      "{\n\t\"classname\" \"trigger_once\"\n\t\"targetname\" \"trig_boss\"\n\t\"OnStartTouch\" \"npc_template_maker_boss_1,Enable,0,0,-1\"\n}\n\n",
      "\n{\n\t\"templateName\" \"npc_creta capitan\"\n\t\"NPCTargetname\" \"26101/Target\"\n\t\"CurrentSpawnCount\" \"1\"\n\t\"RespawnSpawnCount\" \"0\"\n\t\"RespawnTime\" \"300\"\n\t\"classname\" \"npc_template_maker\"\n\t\"targetname\" \"npc_template_maker_boss_1\"\n\t\"StartDisabled\" \"1\"\n\t\"DestinationGroup\" \"spawn_point_room7_m1\"\n\t\"MaxNPCCount\" \"1\"\n\t\"MaxLiveChildren\" \"1\"\n\t\"SpawnFrequency\" \"0.8\"\n\t\"SpawnElite\" \"0\"\n\t\"GroupNumber\" \"0\"\n\t\"RespawnTime\" \"300\"\n\t\"WakeUpDistance\" \"1000\"\n\t\"WakeUpHeight\" \"-1\"\n\t\"DropItem\" \"3\"\n\t\"IsDamageContributionTarget\" \"1\"\n}\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_equalquest_2\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_capitan_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "26101/Target",
        "target_value": 3
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "3_14",
    "landmark_name": null,
    "entity_scripts": [
      "{\n\t\"classname\" \"trigger_once\"\n\t\"targetname\" \"trig_boss\"\n\t\"OnStartTouch\" \"npc_template_maker_boss_1,Enable,0,0,-1\"\n}\n\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "\n{\n\t\"templateName\" \"npc_creta capitan\"\n\t\"NPCTargetname\" \"26102/Target\"\n\t\"CurrentSpawnCount\" \"1\"\n\t\"RespawnSpawnCount\" \"0\"\n\t\"RespawnTime\" \"300\"\n\t\"classname\" \"npc_template_maker\"\n\t\"targetname\" \"npc_template_maker_boss_1\"\n\t\"StartDisabled\" \"1\"\n\t\"DestinationGroup\" \"spawn_point_room7_m1\"\n\t\"MaxNPCCount\" \"1\"\n\t\"MaxLiveChildren\" \"1\"\n\t\"SpawnFrequency\" \"0.8\"\n\t\"SpawnElite\" \"0\"\n\t\"GroupNumber\" \"0\"\n\t\"RespawnTime\" \"300\"\n\t\"WakeUpDistance\" \"1000\"\n\t\"WakeUpHeight\" \"-1\"\n\t\"DropItem\" \"3\"\n\t\"IsDamageContributionTarget\" \"1\"\n}\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_equalquest_2\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_capitan_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "26102/Target",
        "target_value": 3
      }
    ]
  }
]
$json$);
