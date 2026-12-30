insert into cfg_battles (quest_key, sectors) values
('quest_hardcore_dungeon_02', $json$
[
  {
    "sector_no": 1,
    "map_name": "h02",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_mboss,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1d,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"command1,command,telepathy_add_msg tutorial GameUI_Heroes_quest_hardcore_1,2,-1\"\r\n\t\"OnStartTouch\" \"command2,command,telepathy_add_msg tutorial GameUI_Heroes_quest_hardcore_2,5,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_vamplord hardcore\"\r\n\t\"NPCTargetname\" \"11833/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1d\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_room_1_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"2\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "11833/Target",
        "target_value": 5
      }
    ]
  }
]
$json$);
