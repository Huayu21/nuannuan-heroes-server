insert into cfg_battles (quest_key, sectors) values
('quest_vampire_glitter', $json$
[
  {
    "sector_no": 99,
    "map_name": "03h",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_1,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_2,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_3,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_4,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room_3,PlaySound,,1.0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_2_out,Disable,,0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_3_out,Disable,,0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_4_out,Disable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss_3,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_13\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"InitAtSave\" \"0\"\r\n\t\"OnHitMax\" \"bgm_mboss_3,StopSound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_effect\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire glitter\"\r\n\t\"NPCTargetname\" \"1985/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"1\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"2\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_13,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire moonchopper\"\r\n\t\"NPCTargetname\" \"1986/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"1\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"2\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_13,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
