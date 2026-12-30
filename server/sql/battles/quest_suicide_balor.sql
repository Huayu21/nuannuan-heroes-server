insert into cfg_battles (quest_key, sectors) values
('quest_suicide_balor', $json$
[
  {
    "sector_no": 1,
    "map_name": "w_boss02",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_balor\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_5,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss_balor_horse_rider\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm,playsound,0,2,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_8,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_bgm,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_bgm\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"bgm,playsound,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_balor_horse_rider general\"\r\n\t\"NPCTargetname\" \"18916\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_8\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_balor_horse_rider\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"1\"\r\n\t\"IsDamageContributionTarget\" \"0\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_balor general\"\r\n\t\"NPCTargetname\" \"18917/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_5\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawnpoint_balor\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"1\"\r\n\t\"OnAllSpawnedDead\" \"bgm,stopsound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "18916",
        "target_value": 1
      },
      {
        "target_name": "18917/Target",
        "target_value": 1
      }
    ]
  }
]
$json$);
