insert into cfg_battles (quest_key, sectors) values
('quest_tomb', $json$
[
  {
    "sector_no": 1,
    "map_name": "13a_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"npc_actor\"\r\n\t\"targetname\" \"npc_milled\"\r\n\t\"angles\" \"0 269.5 0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"variation\" \"milled_robe\"\r\n\t\"origin\" \"178 120 774\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"env_effect_executor\"\r\n\t\"targetname\" \"effect_npc_13a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"EFXFilename\" \"effects/toggle_effect.efx\"\r\n\t\"origin\" \"202 62 770\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"info_target\"\r\n\t\"targetname\" \"info_signboard_13a_monarka\"\r\n\t\"origin\" \"202 56 880\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_signboard\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_npc_13a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"map_out_command,Command,enter_building morvan.13a_monarka,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"npc_actor\"\r\n\t\"targetname\" \"npc_reika\"\r\n\t\"angles\" \"0 270 0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"variation\" \"reika\"\r\n\t\"origin\" \"236 118 780\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_1_2,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_6,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_3,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_1_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_start,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_6,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_3,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18701/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_a\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18702/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_b\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18703/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_4\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_c\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"18704/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_6\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_b\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"18705/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_7\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_1_c\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 2,
        "landmark_name": "landmark2"
      }
    ],
    "targets": [
      {
        "target_name": "18701/Target",
        "target_value": 4
      },
      {
        "target_name": "18702/Target",
        "target_value": 4
      },
      {
        "target_name": "18703/Target",
        "target_value": 4
      },
      {
        "target_name": "18704/Target",
        "target_value": 4
      },
      {
        "target_name": "18705/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 2,
    "map_name": "13b_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"33 -312 637\"\r\n\t\"angles\" \"0.195198 91.6124 1.72046\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"33 -312 637\"\r\n\t\"angles\" \"0.195198 91.6124 1.72046\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 2,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 3,
        "landmark_name": "landmark2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 3,
    "map_name": "13c_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_3_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_3_6,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_spawn_3_4,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_11,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_8,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_12,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_10,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_14,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_3_6\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_3_2,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_spawn_3_4,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_11,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_8,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_12,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_10,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_14,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_respawn\"\r\n\t\"targetname\" \"trig_spawn_3_4\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_spawn_3_2,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_spawn_3_6,Disable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_7,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_11,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_8,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_12,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_10,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_14,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"event_of_trial\"\r\n\t\"targetname\" \"event_of_trial_12\"\r\n\t\"EventProbability\" \"10\"\r\n\t\"EffectiveGroup\" \"1\"\r\n\t\"TrialMod_1\" \"0\"\r\n\t\"TrialMod_2\" \"1\"\r\n\t\"TrialMod_3\" \"2\"\r\n\t\"trialCount\" \"3\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"event_of_trial\"\r\n\t\"targetname\" \"event_of_trial_13\"\r\n\t\"EventProbability\" \"10\"\r\n\t\"EffectiveGroup\" \"2\"\r\n\t\"TrialMod_1\" \"0\"\r\n\t\"TrialMod_2\" \"1\"\r\n\t\"TrialMod_3\" \"2\"\r\n\t\"trialCount\" \"3\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_14\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"InitAtSave\" \"0\"\r\n\t\"OnHitMax\" \"npc_template_maker_15,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"bgm_s2ep1_tomb,PlaySound,0,0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_1,PlaySound,0,0,-1\"\r\n\t\"OnHitMax\" \"lock,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"trig_lock,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"trig_teleport_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"event_of_trial\"\r\n\t\"targetname\" \"event_of_trial_18\"\r\n\t\"EventProbability\" \"10\"\r\n\t\"EffectiveGroup\" \"3\"\r\n\t\"TrialMod_1\" \"0\"\r\n\t\"TrialMod_2\" \"1\"\r\n\t\"TrialMod_3\" \"2\"\r\n\t\"trialCount\" \"3\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_teleport_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_lock\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_seiren witch\"\r\n\t\"NPCTargetname\" \"18706/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_8\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_a\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18707/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_10\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_c\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate deckhand\"\r\n\t\"NPCTargetname\" \"18708/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_7\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_a\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate mate\"\r\n\t\"NPCTargetname\" \"18709/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_11\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_a\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18710/Target\"\r\n\t\"CurrentSpawnCount\" \"12\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_12\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_b\"\r\n\t\"MaxNPCCount\" \"12\"\r\n\t\"MaxLiveChildren\" \"6\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_14,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_pirate mate\"\r\n\t\"NPCTargetname\" \"18711/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_14\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_c\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab qualteirak\"\r\n\t\"NPCTargetname\" \"18712/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_15\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"4\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"DropItem\" \"2\"\r\n\t\"OnAllSpawnedDead\" \"bgm_s2ep1_tomb,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"sound_removablewall_1,PlaySound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"lock,Disable,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"trig_teleport_1,Disable,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"lock,Break,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_crab tomb\"\r\n\t\"NPCTargetname\" \"18713/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_17\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_3\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"4\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 3,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 4,
        "landmark_name": "landmark2"
      }
    ],
    "targets": [
      {
        "target_name": "18706/Target",
        "target_value": 4
      },
      {
        "target_name": "18707/Target",
        "target_value": 4
      },
      {
        "target_name": "18708/Target",
        "target_value": 4
      },
      {
        "target_name": "18709/Target",
        "target_value": 4
      },
      {
        "target_name": "18710/Target",
        "target_value": 4
      },
      {
        "target_name": "18711/Target",
        "target_value": 4
      },
      {
        "target_name": "18712/Target",
        "target_value": 4
      },
      {
        "target_name": "18713/Target",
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
        "to_sector_no": 5,
        "landmark_name": "landmark2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 5,
    "map_name": "13e_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ore_s2ep1\"\r\n\t\"model\" \"models/objects/misc/unique_box01.mdl\"\r\n\t\"origin\" \"-182 -105 805\"\r\n\t\"angles\" \"-0.764762 327.415 -12.477\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"295 2660 599\"\r\n\t\"angles\" \"0 189 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_3\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"295 2660 599\"\r\n\t\"angles\" \"0 189 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 5,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 6,
        "landmark_name": "landmark2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 6,
    "map_name": "13f_new",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ore_s2ep1\"\r\n\t\"model\" \"models/objects/misc/unique_box01.mdl\"\r\n\t\"origin\" \"477 1882 619\"\r\n\t\"angles\" \"-0.132799 179.1 -0.0791992\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ore_s2ep1\"\r\n\t\"model\" \"models/objects/misc/unique_box01.mdl\"\r\n\t\"origin\" \"357 -394 615\"\r\n\t\"angles\" \"1.23337 151.371 -1.64931\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"56 1470 615\"\r\n\t\"angles\" \"0 269 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"56 1470 615\"\r\n\t\"angles\" \"0 269 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 6,
        "trigger_name": "changelevel_trigger_end2",
        "to_sector_no": 7,
        "landmark_name": "landmark2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 7,
    "map_name": "13g",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"-40 -2424 584\"\r\n\t\"angles\" \"0 335.5 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"treasure_box\"\r\n\t\"entityname\" \"rare_treasure_box_2\"\r\n\t\"model\" \"models/objects/m_event/treasure_chest.mdl\"\r\n\t\"origin\" \"56 1470 615\"\r\n\t\"angles\" \"0 269 0\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"spawntype\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_skip_cutscene_part_A\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_seiren_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 7,
        "trigger_name": "trig_7_6",
        "to_sector_no": 6,
        "landmark_name": "spawn_6_7"
      },
      {
        "from_sector_no": 7,
        "trigger_name": "trig_7_5",
        "to_sector_no": 5,
        "landmark_name": "spawn_5_7"
      },
      {
        "from_sector_no": 7,
        "trigger_name": "changelevel_trigger",
        "to_sector_no": 8,
        "landmark_name": "landmark"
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
      },
      {
        "from_sector_no": 8,
        "trigger_name": "trig_8_5",
        "to_sector_no": 5,
        "landmark_name": "spawn_5_8"
      }
    ],
    "targets": []
  }
]
$json$);
