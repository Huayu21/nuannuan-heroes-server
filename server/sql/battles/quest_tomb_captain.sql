insert into cfg_battles (quest_key, sectors) values
('quest_tomb_captain', $json$
[
  {
    "sector_no": 1,
    "map_name": "13a_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"npc_actor\"\r\n\t\"targetname\" \"npc_milled\"\r\n\t\"angles\" \"0 269.5 0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"variation\" \"milled_robe\"\r\n\t\"origin\" \"178 120 774\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"env_effect_executor\"\r\n\t\"targetname\" \"effect_npc_13a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"EFXFilename\" \"effects/toggle_effect.efx\"\r\n\t\"origin\" \"202 62 770\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"info_target\"\r\n\t\"targetname\" \"info_signboard_13a_monarka\"\r\n\t\"origin\" \"202 56 880\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_signboard\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_npc_13a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"map_out_command,Command,enter_building morvan.13a_monarka,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"npc_actor\"\r\n\t\"targetname\" \"npc_reika\"\r\n\t\"angles\" \"0 270 0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"variation\" \"reika\"\r\n\t\"origin\" \"236 118 780\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_1_2,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_6,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_3,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_1_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_start,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_6,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_3,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"19201/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_a\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"19202/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_b\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"19203/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_4\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_c\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"19204/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_6\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_b\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"19205/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_7\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_c\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 4,
        "landmark_name": "landmark2"
      }
    ],
    "targets": [
      {
        "target_name": "19201/Target",
        "target_value": 4
      },
      {
        "target_name": "19202/Target",
        "target_value": 4
      },
      {
        "target_name": "19203/Target",
        "target_value": 4
      },
      {
        "target_name": "19204/Target",
        "target_value": 4
      },
      {
        "target_name": "19205/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 4,
    "map_name": "13d_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"-404 2407 608\"\r\n\t\"angles\" \"10.1933 202.417 1.519\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"-404 2407 608\"\r\n\t\"angles\" \"10.1933 202.417 1.519\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 4,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 8,
        "landmark_name": "landmark2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 8,
    "map_name": "13_mboss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ore_s2ep1\"\r\n\t\"model\" \"models/objects/misc/unique_box01.mdl\"\r\n\t\"origin\" \"453 8 140\"\r\n\t\"angles\" \"0.129859 358.727 -1.37867\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"8 -552 177\"\r\n\t\"angles\" \"2.99897 88.4979 -0.0786037\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"8 -552 177\"\r\n\t\"angles\" \"2.99897 88.4979 -0.0786037\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_skip_cutscene_part_A\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equal\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_pirate_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 8,
        "trigger_name": "trig_8_4",
        "to_sector_no": 4,
        "landmark_name": "spawn_4_8"
      }
    ],
    "targets": []
  }
]
$json$);
