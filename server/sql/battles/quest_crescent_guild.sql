insert into cfg_battles (quest_key, sectors) values
('quest_crescent_guild', $json$
[
  {
    "sector_no": 1,
    "map_name": "14a_guild",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "trig_1_2",
        "to_sector_no": 2,
        "landmark_name": "spawn_2_1"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 2,
    "map_name": "14b_guild",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 2,
        "trigger_name": "trig_2_1",
        "to_sector_no": 1,
        "landmark_name": "spawn_1_2"
      },
      {
        "from_sector_no": 2,
        "trigger_name": "trig_2_3",
        "to_sector_no": 3,
        "landmark_name": "spawn_3_2"
      },
      {
        "from_sector_no": 2,
        "trigger_name": "trig_2_5",
        "to_sector_no": 5,
        "landmark_name": "spawn_5_2"
      },
      {
        "from_sector_no": 2,
        "trigger_name": "trig_2_4",
        "to_sector_no": 6,
        "landmark_name": "spawn_4_2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 3,
    "map_name": "14c_guild",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 3,
        "trigger_name": "trig_3_2",
        "to_sector_no": 2,
        "landmark_name": "spawn_2_3"
      },
      {
        "from_sector_no": 3,
        "trigger_name": "trig_3_4",
        "to_sector_no": 4,
        "landmark_name": "spawn_4_3"
      },
      {
        "from_sector_no": 3,
        "trigger_name": "trig_3_5",
        "to_sector_no": 5,
        "landmark_name": "spawn_5_3"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 4,
    "map_name": "14d_guild",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 4,
        "trigger_name": "trig_4_2",
        "to_sector_no": 2,
        "landmark_name": "spawn_2_4"
      },
      {
        "from_sector_no": 4,
        "trigger_name": "trig_4_6",
        "to_sector_no": 6,
        "landmark_name": "spawn_6_4"
      },
      {
        "from_sector_no": 4,
        "trigger_name": "trig_4_3",
        "to_sector_no": 3,
        "landmark_name": "spawn_3_4"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 5,
    "map_name": "14e_guild",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 5,
        "trigger_name": "trig_5_2",
        "to_sector_no": 2,
        "landmark_name": "spawn_2_5"
      },
      {
        "from_sector_no": 5,
        "trigger_name": "trig_5_3",
        "to_sector_no": 3,
        "landmark_name": "spawn_3_5"
      },
      {
        "from_sector_no": 5,
        "trigger_name": "trig_5_6",
        "to_sector_no": 6,
        "landmark_name": "spawn_6_5"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 6,
    "map_name": "14f_guild",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_skip_cutscene_part_A\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_troll2 kieru_guild\"\r\n\t\"NPCTargetname\" \"90001/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_8_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 6,
        "trigger_name": "trig_6_5",
        "to_sector_no": 5,
        "landmark_name": "spawn_5_6"
      },
      {
        "from_sector_no": 6,
        "trigger_name": "trig_6_4",
        "to_sector_no": 4,
        "landmark_name": "spawn_4_6"
      }
    ],
    "targets": [
      {
        "target_name": "90001/Target",
        "target_value": 3
      }
    ]
  }
]
$json$);
