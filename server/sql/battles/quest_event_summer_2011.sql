insert into cfg_battles (quest_key, sectors) values
('quest_event_summer_2011', $json$
[
  {
    "sector_no": 1,
    "map_name": "01j",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way1a,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable wall1,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room1,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way2a,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room2b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable wall2,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room2,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room3\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room3a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable wall3,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room3,PlaySound,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room4\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room4a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room4b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room4c,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable wall4,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room4,PlaySound,,1.0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss,PlaySound,,0.5,1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin\"\r\n\t\"NPCTargetname\" \"15801/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin\"\r\n\t\"NPCTargetname\" \"15802/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"removable wall1,Disable,,1.0,-1\"\r\n\t\"OnAllSpawnedDead\" \"sound_removablewall_room1,PlaySound,,1.0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin\"\r\n\t\"NPCTargetname\" \"15803/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way2\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin\"\r\n\t\"NPCTargetname\" \"15804/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll event_sharptooth\"\r\n\t\"NPCTargetname\" \"15805/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"1\"\r\n\t\"OnAllSpawnedDead\" \"removable wall2,Disable,,1.0,-1\"\r\n\t\"OnAllSpawnedDead\" \"sound_removablewall_room2,PlaySound,,1.0,-1\"\r\n\t\"OnAllSpawnedDead\" \"command,Command,telepathy_add_msg tutorial GameUI_Heroes_01j_finish_1,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"command,Command,telepathy_add_msg tutorial GameUI_Heroes_01j_finish_2,8.0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin\"\r\n\t\"NPCTargetname\" \"15806/Target\"\r\n\t\"CurrentSpawnCount\" \"4\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room3a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room3\"\r\n\t\"MaxNPCCount\" \"4\"\r\n\t\"MaxLiveChildren\" \"4\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"OnAllSpawnedDead\" \"removable wall3,Disable,,1.0,-1\"\r\n\t\"OnAllSpawnedDead\" \"sound_removablewall_room3,PlaySound,,1.0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin\"\r\n\t\"NPCTargetname\" \"15807/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room4a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room4\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll mockin_ranger\"\r\n\t\"NPCTargetname\" \"15808/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room4b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room4\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_gnoll event_wolftail\"\r\n\t\"NPCTargetname\" \"15809/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room4c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room4\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,StopSound,,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"command,Command,telepathy_add_msg tutorial GameUI_Heroes_01j_evilcore_1,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"command,Command,telepathy_add_msg tutorial GameUI_Heroes_01j_evilcore_2,8,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_protectee goddess_event\"\r\n\t\"NPCTargetname\" \"15810/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_protectee_goddess_event\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"DestinationGroup\" \"spawn_point_room4_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "15801/Target",
        "target_value": 4
      },
      {
        "target_name": "15802/Target",
        "target_value": 4
      },
      {
        "target_name": "15803/Target",
        "target_value": 4
      },
      {
        "target_name": "15804/Target",
        "target_value": 4
      },
      {
        "target_name": "15805/Target",
        "target_value": 4
      },
      {
        "target_name": "15806/Target",
        "target_value": 4
      },
      {
        "target_name": "15807/Target",
        "target_value": 4
      },
      {
        "target_name": "15808/Target",
        "target_value": 4
      },
      {
        "target_name": "15809/Target",
        "target_value": 4
      },
      {
        "target_name": "15810/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
