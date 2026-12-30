insert into cfg_battles (quest_key, sectors) values
('quest_special_succubus_125', $json$
[
  {
    "sector_no": 1,
    "map_name": "09d",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_2_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_2a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_2b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_2_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_2a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_2b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_4a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4c,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4d,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_4a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4c,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4d,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_5a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_5b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_5a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_5b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_6\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_6a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_7\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_7a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_7b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_7c,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_8\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_8a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_8b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_9\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_9a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_9b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"effect_ghostwall_1,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"effect_ghostwall_1,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"room_1c,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_1d,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_2\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"ghostwall_1,kill,0,0,-1\"\r\n\t\"OnHitMax\" \"ghostwallsound_1,PlaySound,0,0,-1\"\r\n\t\"OnHitMax\" \"wooddoor_medium13,setdamagefilter,0,0,-1\"\r\n\t\"OnHitMax\" \"effect_ghostwall_1,kill,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_2a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_2b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"effect_ghostwall_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_2,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_3\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"room_2c,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_2d,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_4\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"ghostwall_2,kill,0,0,-1\"\r\n\t\"OnHitMax\" \"ghostwallsound_2,PlaySound,0,0,-1\"\r\n\t\"OnHitMax\" \"wooddoor_medium15,setdamagefilter,0,0,-1\"\r\n\t\"OnHitMax\" \"effect_ghostwall_2,kill,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_10\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_10a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_3a,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"60501/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60502/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"60503/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60504/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"60505/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"maker_puzzle_fail\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_puzzle_fail\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.1\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"light_puzzle_fail,TurnOff,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"foottrap_faileffect*,SetTextureIndex,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"light_puzzle_normal,TurnOff,1,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"effect_foottrap*,StartFadeOut,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"move_hiddenroom_puzzle_unlocker,Open,1,0.10,-1\"\r\n\t\"OnAllSpawnedDead\" \"ghostwall_puzzle,kill,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"ghostwallsound_puzzle,PlaySound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60506/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4a\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"60507/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60508/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"60509/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4c\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60510/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4d\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60511/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_5b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_5\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"60512/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_5a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_5\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60513/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_6a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_6\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"60514/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_7a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_7\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60515/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_7b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_7\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60516/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_7c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_7\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60517/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_8a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_8\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60518/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_8b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_8\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"60519/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_9a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_9\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"60520/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_9b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_9\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"60521/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60522/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"60523/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60524/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"60525/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_3,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60526/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_3,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"60527/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_4,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60528/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_4,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"60529/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_10a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_10\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_succubus queen_special\"\r\n\t\"NPCTargetname\" \"60530/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_3a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_succubus,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "60501/Target",
        "target_value": 4
      },
      {
        "target_name": "60502/Target",
        "target_value": 4
      },
      {
        "target_name": "60503/Target",
        "target_value": 4
      },
      {
        "target_name": "60504/Target",
        "target_value": 4
      },
      {
        "target_name": "60505/Target",
        "target_value": 4
      },
      {
        "target_name": "60506/Target",
        "target_value": 4
      },
      {
        "target_name": "60507/Target",
        "target_value": 4
      },
      {
        "target_name": "60508/Target",
        "target_value": 4
      },
      {
        "target_name": "60509/Target",
        "target_value": 4
      },
      {
        "target_name": "60510/Target",
        "target_value": 4
      },
      {
        "target_name": "60511/Target",
        "target_value": 4
      },
      {
        "target_name": "60512/Target",
        "target_value": 4
      },
      {
        "target_name": "60513/Target",
        "target_value": 4
      },
      {
        "target_name": "60514/Target",
        "target_value": 4
      },
      {
        "target_name": "60515/Target",
        "target_value": 4
      },
      {
        "target_name": "60516/Target",
        "target_value": 4
      },
      {
        "target_name": "60517/Target",
        "target_value": 4
      },
      {
        "target_name": "60518/Target",
        "target_value": 4
      },
      {
        "target_name": "60519/Target",
        "target_value": 4
      },
      {
        "target_name": "60520/Target",
        "target_value": 4
      },
      {
        "target_name": "60521/Target",
        "target_value": 4
      },
      {
        "target_name": "60522/Target",
        "target_value": 4
      },
      {
        "target_name": "60523/Target",
        "target_value": 4
      },
      {
        "target_name": "60524/Target",
        "target_value": 4
      },
      {
        "target_name": "60525/Target",
        "target_value": 4
      },
      {
        "target_name": "60526/Target",
        "target_value": 4
      },
      {
        "target_name": "60527/Target",
        "target_value": 4
      },
      {
        "target_name": "60528/Target",
        "target_value": 4
      },
      {
        "target_name": "60529/Target",
        "target_value": 4
      },
      {
        "target_name": "60530/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
