insert into cfg_battles (quest_key, sectors) values
('quest_mirage_tower', $json$
[
  {
    "sector_no": 6,
    "map_name": "ft_c",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_16,Enable,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_21,Enable,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig3\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_20,Enable,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig4\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_19,Enable,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig5\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_18,Enable,0,1,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_3,playsound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig6\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_22,Enable,0,1,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_3,stopsound,1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig7\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_24,Enable,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig8\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_27,Enable,0,2,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig9\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_28,Enable,0,1,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"spawn_trig10\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_mirage_30,Enable,0,1,-1\"\r\n\t\"OnStartTouch\" \"bgm_boss_2,playsound,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_succubus mirage\"\r\n\t\"NPCTargetname\" \"20860/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"Difficulty\" \"-1\"\r\n\t\"HP\" \"530700\"\r\n\t\"DEF\" \"26000\"\r\n\t\"Critical\" \"180\"\r\n\t\"CriticalDmgFactor\" \"130\"\r\n\t\"Res_Critical\" \"130\"\r\n\t\"ATK_Speed\" \"1.2\"\r\n\t\"Down_Damage\" \"55\"\r\n\t\"Max_Down_Gauge\" \"-1\"\r\n\t\"Damage_Base\" \"65\"\r\n\t\"classname\" \"npc_template_maker_mirage\"\r\n\t\"targetname\" \"npc_template_maker_mirage_28\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_floor_9\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"MirageMonsterID\" \"29\"\r\n\t\"MirageFloor\" \"29\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_macha mirage\"\r\n\t\"NPCTargetname\" \"20862/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"Difficulty\" \"-1\"\r\n\t\"HP\" \"672220\"\r\n\t\"DEF\" \"26000\"\r\n\t\"Critical\" \"180\"\r\n\t\"CriticalDmgFactor\" \"130\"\r\n\t\"Res_Critical\" \"130\"\r\n\t\"ATK_Speed\" \"1\"\r\n\t\"Down_Damage\" \"55\"\r\n\t\"Max_Down_Gauge\" \"6500\"\r\n\t\"Damage_Base\" \"70\"\r\n\t\"classname\" \"npc_template_maker_mirage\"\r\n\t\"targetname\" \"npc_template_maker_mirage_30\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_floor_10\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"MirageMonsterID\" \"30\"\r\n\t\"MirageFloor\" \"30\"\r\n\t\"OnAllSpawnedDead\" \"bgm_boss_2,stopsound,1,15,1\"\r\n\t\"OnAllSpawnedDead\" \"command_02,command,force_start_touch boss_hurt_end_2,0,1\"\r\n\t\"OnAllSpawnedDead\" \"command_03,command,telepathy_add_msg tutorial Heroes_Message_mirage_tower_clear,10,1\"\r\n\t\"OnAllSpawnedDead\" \"command_04,command,telepathy_add_msg tutorial Heroes_Message_mirage_tower_clear_01,13,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 6,
        "trigger_name": "",
        "to_sector_no": 7,
        "landmark_name": ""
      }
    ],
    "targets": []
  }
]
$json$);
