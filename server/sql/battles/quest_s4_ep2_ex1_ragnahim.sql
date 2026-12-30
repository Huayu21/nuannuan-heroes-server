insert into cfg_battles (quest_key, sectors) values
('quest_s4_ep2_ex1_ragnahim', $json$
[
  {
    "sector_no": 1,
    "map_name": "4_03",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"quest_fade_in\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"story_fade_in\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"severcommand_wall,command,force_start_touch trig_lock_wall,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,2,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_bgm\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_start_story\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_before_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_ragnahim general\"\r\n\t\"NPCTargetname\" \"20926/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"trig_bgm,Disable,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "20926/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "4_03",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"env_effect_executor\"\r\n\t\"targetname\" \"teleport_assist_03\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"quest_fade_in\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"story_fade_in\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_boss_template_maker,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"severcommand_wall,command,force_start_touch trig_lock_wall,0,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,2,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_bgm\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_boss,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_start_story\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_before_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"teleport_point_enable,command,force_start_touch trig_teleport_01,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_ragnahim general\"\r\n\t\"NPCTargetname\" \"20934/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_boss_template_maker\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss,stopsound,1,0,1\"\r\n\t\"OnAllSpawnedDead\" \"trig_bgm,Disable,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "20934/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
