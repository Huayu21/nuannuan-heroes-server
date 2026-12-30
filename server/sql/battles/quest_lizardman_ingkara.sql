insert into cfg_battles (quest_key, sectors) values
('quest_lizardman_ingkara', $json$
[
  {
    "sector_no": 1,
    "map_name": "07_mboss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ep7_pot_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-583.33 376.379 256.043\"\r\n\t\"spawnflags\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"ep7_ore_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"origin\" \"572.317 410.074 258.774\"\r\n\t\"angles\" \"0 271 0\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"room_1c,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_1d,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_1e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_2\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"3\"\r\n\t\"OnHitMax\" \"ghostwall_1,disable,0,0,-1\"\r\n\t\"OnHitMax\" \"ghostwallsound_1,playsound,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman assasin\"\r\n\t\"NPCTargetname\" \"10601/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman shaman\"\r\n\t\"NPCTargetname\" \"10602/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman assasin\"\r\n\t\"NPCTargetname\" \"10603/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman shaman\"\r\n\t\"NPCTargetname\" \"10604/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman assasin\"\r\n\t\"NPCTargetname\" \"10605/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman shaman\"\r\n\t\"NPCTargetname\" \"10606/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman ingkara\"\r\n\t\"NPCTargetname\" \"10607/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_mboss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "10601/Target",
        "target_value": 4
      },
      {
        "target_name": "10602/Target",
        "target_value": 4
      },
      {
        "target_name": "10603/Target",
        "target_value": 4
      },
      {
        "target_name": "10604/Target",
        "target_value": 4
      },
      {
        "target_name": "10605/Target",
        "target_value": 4
      },
      {
        "target_name": "10606/Target",
        "target_value": 4
      },
      {
        "target_name": "10607/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "07_mboss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"ep7_pot_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-583.33 376.379 256.043\"\r\n\t\"spawnflags\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"ep7_ore_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock01.mdl\"\r\n\t\"origin\" \"572.317 410.074 258.774\"\r\n\t\"angles\" \"0 271 0\"\r\n\t\"spawnflags\" \"8\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"room_1c,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_1d,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_1e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_2\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"3\"\r\n\t\"OnHitMax\" \"ghostwall_1,disable,0,0,-1\"\r\n\t\"OnHitMax\" \"ghostwallsound_1,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman assasin\"\r\n\t\"NPCTargetname\" \"10608/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman shaman\"\r\n\t\"NPCTargetname\" \"10609/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman assasin\"\r\n\t\"NPCTargetname\" \"10610/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman shaman\"\r\n\t\"NPCTargetname\" \"10611/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman assasin\"\r\n\t\"NPCTargetname\" \"10612/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman shaman\"\r\n\t\"NPCTargetname\" \"10613/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lizardman ingkara\"\r\n\t\"NPCTargetname\" \"10614/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_mboss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "10608/Target",
        "target_value": 4
      },
      {
        "target_name": "10609/Target",
        "target_value": 4
      },
      {
        "target_name": "10610/Target",
        "target_value": 4
      },
      {
        "target_name": "10611/Target",
        "target_value": 4
      },
      {
        "target_name": "10612/Target",
        "target_value": 4
      },
      {
        "target_name": "10613/Target",
        "target_value": 4
      },
      {
        "target_name": "10614/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
