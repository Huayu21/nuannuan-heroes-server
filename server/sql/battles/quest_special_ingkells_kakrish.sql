insert into cfg_battles (quest_key, sectors) values
('quest_special_ingkells_kakrish', $json$
[
  {
    "sector_no": 1,
    "map_name": "09_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_cutscene_inkels_entry\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_gate_control_random\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"timer_gate_control_random,FireTimer,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"bgm_ep8_ingkells,Playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_clear_npc\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_cutscene_inkels_entry,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind ingkells_special\"\r\n\t\"NPCTargetname\" \"36901/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_ep8_ingkells,Stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"timer_gate_control_random,Disable,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"trigger_clear_npc,Enable,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "36901/Target",
        "target_value": 3
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "09_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_cutscene_inkels_entry\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_gate_control_random\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"timer_gate_control_random,FireTimer,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"bgm_ep8_ingkells,Playsound,0,0,-1\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_clear_npc\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trig_cutscene_inkels_entry,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_mankind ingkells_special\"\r\n\t\"NPCTargetname\" \"36907/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_ep8_ingkells,Stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"timer_gate_control_random,Disable,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"trigger_clear_npc,Enable,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
