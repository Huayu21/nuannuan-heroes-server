insert into cfg_battles (quest_key, sectors) values
('quest_suicide_laura', $json$
[
  {
    "sector_no": 1,
    "map_name": "w_boss04",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_test\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_teleport\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_bgm\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"boss_bgm,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_test_02\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_8,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_teleport,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_bgm,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"boss_bgm,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_stem_spawn\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_12,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_13,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_14,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_15,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_laura_stem legs_01\"\r\n\t\"NPCTargetname\" \"21962\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_12\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_stem_01\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"-1\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_laura general\"\r\n\t\"NPCTargetname\" \"21964/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_8\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_laura\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"-1\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"1\"\r\n\t\"OnAllSpawnedDead\" \"boss_bgm,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"trig_bgm,Disable,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_laura_stem legs_02\"\r\n\t\"NPCTargetname\" \"21967\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_13\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_stem_02\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"2\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"-1\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_laura_stem legs_03\"\r\n\t\"NPCTargetname\" \"21968\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_14\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_stem_03\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"3\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"-1\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_laura_stem legs_04\"\r\n\t\"NPCTargetname\" \"21969\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_15\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_stem_04\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"4\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"-1\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "21964/Target",
        "target_value": 1
      }
    ]
  }
]
$json$);
