insert into cfg_battles (quest_key, sectors) values
('quest_vamplord_normal', $json$
[
  {
    "sector_no": 1,
    "map_name": "03_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_mboss,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1c,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1d,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire normal\"\r\n\t\"NPCTargetname\" \"1990\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire elder\"\r\n\t\"NPCTargetname\" \"1991\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire royalguard\"\r\n\t\"NPCTargetname\" \"1992\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vamplord normal\"\r\n\t\"NPCTargetname\" \"1993/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "1990",
        "target_value": 1
      },
      {
        "target_name": "1992",
        "target_value": 1
      },
      {
        "target_name": "1993/Target",
        "target_value": 3
      }
    ]
  }
]
$json$);
