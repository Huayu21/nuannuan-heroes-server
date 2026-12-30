insert into cfg_battles (quest_key, sectors) values
('quest_s4_ep7_ex1_mana_golem', $json$
[
  {
    "sector_no": 1,
    "map_name": "4_12",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_spawn_way\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_1,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_24,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_25,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"4\"\r\n\t\"InitAtSave\" \"0\"\r\n\t\"OnHitMax\" \"npc_template_maker_32,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_31,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_35,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_37,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_2\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"4\"\r\n\t\"InitAtSave\" \"0\"\r\n\t\"OnHitMax\" \"npc_template_maker_42,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_40,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_41,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_43,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"npc_template_maker_45,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_45\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"5\"\r\n\t\"InitAtSave\" \"0\"\r\n\t\"OnHitMax\" \"client_command_01,command,force_start_touch trig_break_wall_02,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_4,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"boss_bgm,playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_assist_boss,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_assist_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze warrior_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54801/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_01\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze warrior_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54802/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_03\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze warrior_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54803/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_24\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_02\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze warrior_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54804/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_25\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_04\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze assassin_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54805/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_32\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_05\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze assassin_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54806/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_31\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_06\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze assassin_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54807/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_35\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_07\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze assassin_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54808/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_37\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_08\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze shaman_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54809/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_40\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_07\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_45,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze shaman_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54810/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_41\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_08\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_45,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_golem small_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54811/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_42\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_11\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_45,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze warrior_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54812/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_43\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_09\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_45,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_deathfreeze warrior_s4ep7_ex1\"\r\n\t\"NPCTargetname\" \"54813/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_45\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_way_10\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_45,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mana_golem general\"\r\n\t\"NPCTargetname\" \"54814/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_4\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"boss_bgm,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "54801/Target",
        "target_value": 4
      },
      {
        "target_name": "54802/Target",
        "target_value": 4
      },
      {
        "target_name": "54803/Target",
        "target_value": 4
      },
      {
        "target_name": "54804/Target",
        "target_value": 4
      },
      {
        "target_name": "54805/Target",
        "target_value": 4
      },
      {
        "target_name": "54806/Target",
        "target_value": 4
      },
      {
        "target_name": "54807/Target",
        "target_value": 4
      },
      {
        "target_name": "54808/Target",
        "target_value": 4
      },
      {
        "target_name": "54809/Target",
        "target_value": 4
      },
      {
        "target_name": "54810/Target",
        "target_value": 4
      },
      {
        "target_name": "54811/Target",
        "target_value": 4
      },
      {
        "target_name": "54812/Target",
        "target_value": 4
      },
      {
        "target_name": "54813/Target",
        "target_value": 4
      },
      {
        "target_name": "54814/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
