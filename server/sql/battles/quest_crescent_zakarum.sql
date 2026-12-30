insert into cfg_battles (quest_key, sectors) values
('quest_crescent_zakarum', $json$
[
  {
    "sector_no": 1,
    "map_name": "14a_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"npc_actor\"\r\n\t\"targetname\" \"npc_milled\"\r\n\t\"angles\" \"0 269.5 0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"variation\" \"milled_robe\"\r\n\t\"origin\" \"178 120 774\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"env_effect_executor\"\r\n\t\"targetname\" \"effect_npc_13a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"EFXFilename\" \"effects/toggle_effect.efx\"\r\n\t\"origin\" \"202 62 770\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"info_target\"\r\n\t\"targetname\" \"info_signboard_13a_monarka\"\r\n\t\"origin\" \"202 56 880\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_signboard\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_npc_13a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"map_out_command,Command,enter_building morvan.13a_monarka,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"npc_actor\"\r\n\t\"targetname\" \"npc_reika\"\r\n\t\"angles\" \"0 270 0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"variation\" \"reika\"\r\n\t\"origin\" \"236 118 780\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_1_2,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_6,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_3,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_1_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_start,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_6,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_3,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18801/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_a\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18802/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_b\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18803/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_4\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_c\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"18804/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_6\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_b\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"18805/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_7\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_c\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 2,
        "landmark_name": "landmark"
      }
    ],
    "targets": [
      {
        "target_name": "18801/Target",
        "target_value": 4
      },
      {
        "target_name": "18802/Target",
        "target_value": 4
      },
      {
        "target_name": "18803/Target",
        "target_value": 4
      },
      {
        "target_name": "18804/Target",
        "target_value": 4
      },
      {
        "target_name": "18805/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 2,
    "map_name": "14b_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 2,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 6,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 6,
    "map_name": "14f",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 6,
        "trigger_name": "trig_6_2",
        "to_sector_no": 2,
        "landmark_name": "spawn_2_6"
      }
    ],
    "targets": []
  }
]
$json$);
