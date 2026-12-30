insert into cfg_battles (quest_key, sectors) values
('quest_succubus_succubus_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "09d",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_2_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_2a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_2b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_2_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_2a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_2b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_4a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4c,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4d,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_4a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4c,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4d,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_4e,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_5a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_5b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_4_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_5a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_5b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_6\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_6a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_7\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_7a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_7b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_7c,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_8\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_8a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_8b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_9\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_9a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"way_9b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1_back\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"effect_ghostwall_1,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1_front\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"effect_ghostwall_1,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_1\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"room_1c,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_1d,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_2\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"ghostwall_1,kill,0,0,-1\"\r\n\t\"OnHitMax\" \"ghostwallsound_1,PlaySound,0,0,-1\"\r\n\t\"OnHitMax\" \"wooddoor_medium13,setdamagefilter,0,0,-1\"\r\n\t\"OnHitMax\" \"effect_ghostwall_1,kill,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_2a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_2b,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"effect_ghostwall_2,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_2,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_3\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"room_2c,Enable,0,0,-1\"\r\n\t\"OnHitMax\" \"room_2d,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"math_counter\"\r\n\t\"targetname\" \"math_counter_4\"\r\n\t\"startvalue\" \"0\"\r\n\t\"min\" \"0\"\r\n\t\"max\" \"2\"\r\n\t\"OnHitMax\" \"ghostwall_2,kill,0,0,-1\"\r\n\t\"OnHitMax\" \"ghostwallsound_2,PlaySound,0,0,-1\"\r\n\t\"OnHitMax\" \"wooddoor_medium15,setdamagefilter,0,0,-1\"\r\n\t\"OnHitMax\" \"effect_ghostwall_2,kill,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_way_10\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"way_10a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"room_3a,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"29701/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29702/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"29703/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29704/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_2\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"29705/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"maker_puzzle_fail\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_puzzle_fail\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.1\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"light_puzzle_fail,TurnOff,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"foottrap_faileffect*,SetTextureIndex,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"light_puzzle_normal,TurnOff,1,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"effect_foottrap*,StartFadeOut,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"move_hiddenroom_puzzle_unlocker,Open,1,0.10,-1\"\r\n\t\"OnAllSpawnedDead\" \"ghostwall_puzzle,kill,0,0,-1\"\r\n\t\"OnAllSpawnedDead\" \"ghostwallsound_puzzle,PlaySound,0,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29706/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4a\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"29707/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29708/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4b\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"29709/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4c\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29710/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_4e\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_4d\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29711/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_5b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_5\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"29712/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_5a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_5\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29713/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_6a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_6\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind soldier\"\r\n\t\"NPCTargetname\" \"29714/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_7a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_7\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29715/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_7b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_7\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29716/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_7c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_7\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29717/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_8a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_8\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29718/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_8b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_8\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind guarder\"\r\n\t\"NPCTargetname\" \"29719/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_9a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_9\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind crossbowman\"\r\n\t\"NPCTargetname\" \"29720/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_9b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_9\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"29721/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29722/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_1,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"29723/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29724/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_2,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"29725/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_3,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29726/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_3,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_lady hell\"\r\n\t\"NPCTargetname\" \"29727/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2c\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_4,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29728/Target\"\r\n\t\"CurrentSpawnCount\" \"2\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_2d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_2\"\r\n\t\"MaxNPCCount\" \"2\"\r\n\t\"MaxLiveChildren\" \"2\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"math_counter_4,Add,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_attackdog small\"\r\n\t\"NPCTargetname\" \"29729/Target\"\r\n\t\"CurrentSpawnCount\" \"3\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"way_10a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_way_10\"\r\n\t\"MaxNPCCount\" \"3\"\r\n\t\"MaxLiveChildren\" \"3\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_succubus succubus\"\r\n\t\"NPCTargetname\" \"29730/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_3a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_succubus,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "29701/Target",
        "target_value": 4
      },
      {
        "target_name": "29702/Target",
        "target_value": 4
      },
      {
        "target_name": "29703/Target",
        "target_value": 4
      },
      {
        "target_name": "29704/Target",
        "target_value": 4
      },
      {
        "target_name": "29705/Target",
        "target_value": 4
      },
      {
        "target_name": "29706/Target",
        "target_value": 4
      },
      {
        "target_name": "29707/Target",
        "target_value": 4
      },
      {
        "target_name": "29708/Target",
        "target_value": 4
      },
      {
        "target_name": "29709/Target",
        "target_value": 4
      },
      {
        "target_name": "29710/Target",
        "target_value": 4
      },
      {
        "target_name": "29711/Target",
        "target_value": 4
      },
      {
        "target_name": "29712/Target",
        "target_value": 4
      },
      {
        "target_name": "29713/Target",
        "target_value": 4
      },
      {
        "target_name": "29714/Target",
        "target_value": 4
      },
      {
        "target_name": "29715/Target",
        "target_value": 4
      },
      {
        "target_name": "29716/Target",
        "target_value": 4
      },
      {
        "target_name": "29717/Target",
        "target_value": 4
      },
      {
        "target_name": "29718/Target",
        "target_value": 4
      },
      {
        "target_name": "29719/Target",
        "target_value": 4
      },
      {
        "target_name": "29720/Target",
        "target_value": 4
      },
      {
        "target_name": "29721/Target",
        "target_value": 4
      },
      {
        "target_name": "29722/Target",
        "target_value": 4
      },
      {
        "target_name": "29723/Target",
        "target_value": 4
      },
      {
        "target_name": "29724/Target",
        "target_value": 4
      },
      {
        "target_name": "29725/Target",
        "target_value": 4
      },
      {
        "target_name": "29726/Target",
        "target_value": 4
      },
      {
        "target_name": "29727/Target",
        "target_value": 4
      },
      {
        "target_name": "29728/Target",
        "target_value": 4
      },
      {
        "target_name": "29729/Target",
        "target_value": 4
      },
      {
        "target_name": "29730/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
