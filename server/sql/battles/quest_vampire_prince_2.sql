insert into cfg_battles (quest_key, sectors) values
('quest_vampire_prince_2', $json$
[
  {
    "sector_no": 1,
    "map_name": "03h",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"id\" \"1271293\"\r\n\t\"classname\" \"npc_vampire\"\r\n\t\"angles\" \"0 270 0\"\r\n\t\"targetname\" \"actor_prince\"\r\n\t\"renderfx\" \"0\"\r\n\t\"rendermode\" \"0\"\r\n\t\"renderamt\" \"255\"\r\n\t\"rendercolor\" \"255 255 255\"\r\n\t\"disablereceiveshadows\" \"0\"\r\n\t\"disableshadows\" \"0\"\r\n\t\"ExcludeAutoTargeting\" \"1\"\r\n\t\"ExcludeEyeTarget\" \"1\"\r\n\t\"hintlimiting\" \"0\"\r\n\t\"sleepstate\" \"0\"\r\n\t\"wakeradius\" \"0\"\r\n\t\"wakesquad\" \"0\"\r\n\t\"physdamagescale\" \"1.0\"\r\n\t\"skin\" \"0\"\r\n\t\"variation\" \"prince\"\r\n\t\"spawnflags\" \"98308\"\r\n\t\"origin\" \"-1635.97 236.773 -372.91\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock03.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-1918.96 -2151.79 -107.176\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"stage1_rare\"\r\n\t\"model\" \"models/prop/junk/unique_rock03.mdl\"\r\n\t\"spawnflags\" \"8\"\r\n\t\"origin\" \"-1161.28 -3267.87 93.5895\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage3_common\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"-1840.46 -2997.9 72.7795\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_prop1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_prop1,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage3_ultra_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"336.948 -320.351 26.0429\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_prop2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_prop2,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage3_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"1811.77 2366.13 -16.9195\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_prop3\"\r\n\t\"OnStartTouch\" \"npc_template_maker_prop3,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"round_countdown_trigger\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_1,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_2,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_3,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"removable_wall_4,Enable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"sound_removablewall_room_3,PlaySound,,1.0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_2_out,Disable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_3_out,Disable,,1.0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_4_out,Disable,,1.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"removable_wall_2,Disable,,1.0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_room_2,PlaySound,,1.0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_2,TurnOn,,1.0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_2,TurnOff,,30.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_2b,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room2a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room2b,Enable,,0.15,-1\"\r\n\t\"OnStartTouch\" \"trig_room_2_out,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss_1,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter2-1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"OnHitMax\" \"go_to_room_2_out,TurnOn,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_2_out,TurnOff,,30.0,-1\"\r\n\t\"OnHitMax\" \"shake_room_2,StartShake,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_center_2,Display,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2_out\"\r\n\t\"OnStartTouch\" \"sound_stone_1,PlaySound,,0,-1\"\r\n\t\"OnStartTouch\" \"sound_stone_1,StopSound,,4.0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room3a_out,Enable,,5.0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room3b_out,Enable,,5.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter3-1_out\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"removable_wall_3,Disable,,1.0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_room_3,PlaySound,,1.0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_3,TurnOn,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_3,TurnOff,,30.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_3\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_3a,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_3\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room4a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room4b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_3_out,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss_1,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter4-1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"OnHitMax\" \"go_to_room_3_out,Turnon,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_3_out,Turnoff,,30.0,-1\"\r\n\t\"OnHitMax\" \"shake_room_3,StartShake,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_center_3,Display,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_3_out\"\r\n\t\"OnStartTouch\" \"sound_stone_2,PlaySound,,0,-1\"\r\n\t\"OnStartTouch\" \"sound_stone_2,StopSound,,4.0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room5a_out,Enable,,5.0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room5b_out,Enable,,5.0,-1\"\r\n\t\"OnStartTouch\" \"trig_way_4_out,Disable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter5-1_out\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"removable_wall_4,Disable,,1.0,-1\"\r\n\t\"OnHitMax\" \"sound_removablewall_room_4,PlaySound,,1.0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_4,Turnon,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_4,Turnoff,,30.0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4\"\r\n\t\"OnStartTouch\" \"npc_template_maker_way_4a,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_4\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room6a,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room6b,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"trig_room_4_out,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"trig_way_4_out,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_mboss_2,PlaySound,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"npckill_counter6-1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"1\"\r\n\t\"OnHitMax\" \"shake_room_4,StartShake,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_center_4,Display,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_4_out,Turnon,,0,-1\"\r\n\t\"OnHitMax\" \"go_to_room_4_out,Turnoff,,30.0,-1\"\r\n\t\"OnHitMax\" \"trig_prince_cutscene,Enable,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_prince_cutscene\"\r\n\t\"OnStartTouch\" \"sound_stone_3,PlaySound,,0,-1\"\r\n\t\"OnStartTouch\" \"sound_stone_1,StopSound,,4.0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room7a,Enable,,15.6`,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp normal\"\r\n\t\"NPCTargetname\" \"42701/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_prop1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_prop1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp normal\"\r\n\t\"NPCTargetname\" \"42702/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_prop2\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_prop2\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp normal\"\r\n\t\"NPCTargetname\" \"42703/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_prop3\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_prop3\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_jelly blood\"\r\n\t\"NPCTargetname\" \"42704/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_spider red\"\r\n\t\"NPCTargetname\" \"42705/Target\"\r\n\t\"CurrentSpawnCount\" \"10\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"10\"\r\n\t\"MaxLiveChildren\" \"6\"\r\n\t\"SpawnFrequency\" \"0.25\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire normal\"\r\n\t\"NPCTargetname\" \"42706/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin fallenofficer\"\r\n\t\"NPCTargetname\" \"42707/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire normal\"\r\n\t\"NPCTargetname\" \"42708/Target\"\r\n\t\"CurrentSpawnCount\" \"10\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_2\"\r\n\t\"MaxNPCCount\" \"10\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire redbone\"\r\n\t\"NPCTargetname\" \"42709/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter2-1,Add,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss_1,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin servant\"\r\n\t\"NPCTargetname\" \"42710/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room3a_out\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.2\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter3-1_out,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_goblin fallenofficer\"\r\n\t\"NPCTargetname\" \"42711/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room3b_out\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter3-1_out,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire normal\"\r\n\t\"NPCTargetname\" \"42712/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_3a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_3\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire royalguard\"\r\n\t\"NPCTargetname\" \"42713/Target\"\r\n\t\"CurrentSpawnCount\" \"10\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room4a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_3\"\r\n\t\"MaxNPCCount\" \"10\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire ripper\"\r\n\t\"NPCTargetname\" \"42714/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room4b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_3\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter4-1,Add,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss_1,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire royalguard\"\r\n\t\"NPCTargetname\" \"42715/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room5a_out\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter5-1_out,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire elder\"\r\n\t\"NPCTargetname\" \"42716/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room5b_out\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter5-1_out,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire elder\"\r\n\t\"NPCTargetname\" \"42717/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_way_4a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_way_4\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire elder\"\r\n\t\"NPCTargetname\" \"42718/Target\"\r\n\t\"CurrentSpawnCount\" \"10\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room6a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_4\"\r\n\t\"MaxNPCCount\" \"10\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire drinker\"\r\n\t\"NPCTargetname\" \"42719/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room6b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_4\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.5\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter6-1,Add,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss_2,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vampire prince\"\r\n\t\"NPCTargetname\" \"42720/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room7a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_prince\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.3\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"npckill_counter7-1,Add,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss_3,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_vamplord emperor\"\r\n\t\"NPCTargetname\" \"42721/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "42701/Target",
        "target_value": 4
      },
      {
        "target_name": "42702/Target",
        "target_value": 4
      },
      {
        "target_name": "42703/Target",
        "target_value": 4
      },
      {
        "target_name": "42704/Target",
        "target_value": 4
      },
      {
        "target_name": "42705/Target",
        "target_value": 4
      },
      {
        "target_name": "42706/Target",
        "target_value": 4
      },
      {
        "target_name": "42707/Target",
        "target_value": 4
      },
      {
        "target_name": "42708/Target",
        "target_value": 4
      },
      {
        "target_name": "42709/Target",
        "target_value": 4
      },
      {
        "target_name": "42710/Target",
        "target_value": 4
      },
      {
        "target_name": "42711/Target",
        "target_value": 4
      },
      {
        "target_name": "42712/Target",
        "target_value": 4
      },
      {
        "target_name": "42713/Target",
        "target_value": 4
      },
      {
        "target_name": "42714/Target",
        "target_value": 4
      },
      {
        "target_name": "42715/Target",
        "target_value": 4
      },
      {
        "target_name": "42716/Target",
        "target_value": 4
      },
      {
        "target_name": "42717/Target",
        "target_value": 4
      },
      {
        "target_name": "42718/Target",
        "target_value": 4
      },
      {
        "target_name": "42719/Target",
        "target_value": 4
      },
      {
        "target_name": "42720/Target",
        "target_value": 4
      },
      {
        "target_name": "42721/Target",
        "target_value": 3
      }
    ]
  }
]
$json$);
