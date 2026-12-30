insert into cfg_battles (quest_key, sectors) values
('quest_hardcore_dungeon_01', $json$
[
  {
    "sector_no": 1,
    "map_name": "h01",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"room_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_start_room1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"command1,command,telepathy_add_msg tutorial GameUI_Heroes_quest_hardcore_1,2,1\"\r\n\t\"OnStartTouch\" \"command2,command,telepathy_add_msg tutorial GameUI_Heroes_quest_hardcore_2,5,1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_succubus queen\"\r\n\t\"NPCTargetname\" \"11830/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"2\"\r\n\t\"OnAllSpawnedDead\" \"bgm_queen,StopSound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command2,command,stop_ambient_sound bgm/bgm_h01_queen.wav,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "11830/Target",
        "target_value": 5
      }
    ]
  }
]
$json$);
