--checked
insert into cfg_battles (quest_key, sectors) values
('quest_heropath_S3', $json$
[
  {
    "sector_no": 1,
    "map_name": "hw_s3_1",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room_2avfvf,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_s3_woodenelf,In,0,0,-1\"\r\n\t\"OnStartTouch\" \"command_cutscene1,command,force_start_touch trig_lock_c_a,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_callidus\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120000,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"model\" \"models\\objects\\misc\\unique_miningrock.mdl\"\r\n\t\"origin\" \"2912 872 824\"\r\n\t\"angles\" \"-0.169459 359.886 -0.0200707\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"entityname\" \"ore_s2ep1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_woodenelf heropath\"\r\n\t\"NPCTargetname\" \"23007\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room_2avfvf\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_4_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_s3_woodenelf,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120099,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "",
        "to_sector_no": 2,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 2,
    "map_name": "hw_s3_2",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_bgm,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_cam_mode,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_bgm\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"bgm,playsound,0,2,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_cam_mode\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"boss_cam,command,cam_mode_large_boss 1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_regina\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120100,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_regina queen_heropath\"\r\n\t\"NPCTargetname\" \"23010\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_queen\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120199,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 2,
        "trigger_name": "",
        "to_sector_no": 3,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 3,
    "map_name": "hw_s3_3",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_bgm,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"servercommand,command,force_start_touch trigger_wall,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_bgm\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_set_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_bgm_change\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_boss,stopsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss2,playsound,0,5,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_light_on\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_9\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_lughlamhfada\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120200,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_lughlamhfada heropath\"\r\n\t\"NPCTargetname\" \"23014\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss2,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120299,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 3,
        "trigger_name": "",
        "to_sector_no": 4,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 4,
    "map_name": "hw_s3_4",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_freeze\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n\t\"OnStartTouch\" \"command_for_assist,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_01,2,-1\"\r\n\t\"OnStartTouch\" \"command_for_assist,command,telepathy_add_msg tutorial Heroes_Message_Ds_Siglint_Tutorial_CutScean_Wait_02,9,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_dullahan\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120300,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_dullahan heropath\"\r\n\t\"NPCTargetname\" \"23023\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120399,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 4,
        "trigger_name": "",
        "to_sector_no": 5,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 5,
    "map_name": "hw_s3_5",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_27,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_started,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_started\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"command_started,command,force_start_touch teleport_started,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_aessidhe\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120400,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon old_braha\"\r\n\t\"NPCTargetname\" \"23026\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_0\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_a\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon old_braha_1\"\r\n\t\"NPCTargetname\" \"23027\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon young_braha\"\r\n\t\"NPCTargetname\" \"23028\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_c\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon young_braha_1\"\r\n\t\"NPCTargetname\" \"23029\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_d\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23030\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_4\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_a\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23031\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_5\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23032\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_6\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_c\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23033\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_7\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_d\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23034\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_8\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kraken_a\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23035\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_9\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kraken_b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23036\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_10\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kraken_c\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon kraken\"\r\n\t\"NPCTargetname\" \"23037\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_11\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_kraken_d\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe_summon aessidhe_big\"\r\n\t\"NPCTargetname\" \"23038\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"summon_npc_template_maker_12\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_braha_a\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_aessidhe heropath\"\r\n\t\"NPCTargetname\" \"23039\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_27\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120499,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 5,
        "trigger_name": "",
        "to_sector_no": 6,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 6,
    "map_name": "hw_s3_6",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_raid_teleport_assist,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_raid_teleport_assist\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_arcana\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120500,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_arcana heropath\"\r\n\t\"NPCTargetname\" \"23044\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120599,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 6,
        "trigger_name": "",
        "to_sector_no": 7,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 7,
    "map_name": "hw_s3_7",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"quest_fade_in\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"story_fade_in\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_boss,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_raid_teleport_assist,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_raid_teleport_assist\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_spawn_point_room1_knight\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_spawn_point_room1_templeknight\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_claire\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120600,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_claire heropath\"\r\n\t\"NPCTargetname\" \"23050\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120699,0,1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_hired knight\"\r\n\t\"NPCTargetname\" \"23053\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"battle_ground_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1_knight\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_hired knight\"\r\n\t\"NPCTargetname\" \"23054\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"battle_ground_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1_knight\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_hired knight\"\r\n\t\"NPCTargetname\" \"23055\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"battle_ground_3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1_knight\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind templeknight\"\r\n\t\"NPCTargetname\" \"23057\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"battle_ground_temple_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1_templeknight\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"100\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind templeknight\"\r\n\t\"NPCTargetname\" \"23058\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"battle_ground_temple_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1_templeknight\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"100\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind templeknight\"\r\n\t\"NPCTargetname\" \"23059\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"battle_ground_temple_3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1_templeknight\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"100\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 7,
        "trigger_name": "",
        "to_sector_no": 8,
        "landmark_name": ""
      }
    ],
    "targets": []
  },
  {
    "sector_no": 8,
    "map_name": "hw_s3_8",
    "landmark_name": "spawn_player_callidus",
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"BGM_boss,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_bgm_under\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"BGM_boss_under,playsound,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_break_floor_2F\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"BGM_boss,stopsound,0,3,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notify_macha\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command,command,heropath_guidesystem_begin_guide 120700,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_macha heropath\"\r\n\t\"NPCTargetname\" \"23061/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"BGM_boss_under,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command,command,heropath_guidesystem_begin_guide 120799,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
