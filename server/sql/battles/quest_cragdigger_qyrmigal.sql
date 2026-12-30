insert into cfg_battles (quest_key, sectors) values
('quest_cragdigger_qyrmigal', $json$
[
  {
    "sector_no": 1,
    "map_name": "02k",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-570.213 -327.039 80.5762\"\r\n\t\"angles\" \"-4.04865 347.192 -2.64519\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock02.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-318.266 742.374 74.3181\"\r\n\t\"angles\" \"1.46406 241.426 -0.155804\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-392.269 678.563 75.2758\"\r\n\t\"angles\" \"2.91709 346.895 0.876656\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"380.382 848.091 96.8883\"\r\n\t\"angles\" \"-1.32281 346.642 9.05512\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"targetname\" \"trig_room_qyrmigal\"\r\n\t\"OnStartTouch\" \"leaves,Enable,,0,1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q1,Enable,,0.3,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q2,Enable,,0.6,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q3,Enable,,0.3,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q4,Enable,,0.4,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q5,Enable,,0.8,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q6,Enable,,0.1,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1q7,Enable,,1.2,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1c,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_1,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room_1,PlaySound,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_room_2,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1801/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1802/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1803/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal3\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1804/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q4\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal4\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.7\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1805/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q5\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal5\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.9\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1806/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q6\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal6\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"1.1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger ice\"\r\n\t\"NPCTargetname\" \"1807/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1q7\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_qyrmigal7\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1.3\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_cragdigger qyrmigal\"\r\n\t\"NPCTargetname\" \"1808/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,StopSound,,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"leaves,SetAnimation,dying,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"leaves,DisableSetAnimation,,0.1,-1\"\r\n\t\"OnAllSpawnedDead\" \"leaves,EnableSetAnimation,,4.66,-1\"\r\n\t\"OnAllSpawnedDead\" \"leaves,SetAnimation,idle_dying,4.67,-1\"\r\n\t\"OnAllSpawnedDead\" \"leaves,DisableSetAnimation,,4.68,-1\"\r\n\t\"OnAllSpawnedDead\" \"leaves,StartFadeOut,,10,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "1801/Target",
        "target_value": 4
      },
      {
        "target_name": "1802/Target",
        "target_value": 4
      },
      {
        "target_name": "1803/Target",
        "target_value": 4
      },
      {
        "target_name": "1804/Target",
        "target_value": 4
      },
      {
        "target_name": "1805/Target",
        "target_value": 4
      },
      {
        "target_name": "1806/Target",
        "target_value": 4
      },
      {
        "target_name": "1807/Target",
        "target_value": 4
      },
      {
        "target_name": "1808/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
