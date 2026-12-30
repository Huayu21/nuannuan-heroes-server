insert into cfg_battles (quest_key, sectors) values
('quest_ancient_rupacitus_event_ds', $json$
[
  {
    "sector_no": 1,
    "map_name": "3_26l",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_rupacitus,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_raid_teleport_assist,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_raid_teleport_assist\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_rupacitus ancient_rupacitus\"\r\n\t\"NPCTargetname\" \"45701/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_rupacitus\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_rupacitus_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "45701/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "3_26l",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_boss\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_rupacitus,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"trig_raid_teleport_assist,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_raid_teleport_assist\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OncePerPlayer\" \"1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"teleport_point_enable,command,force_start_touch trig_teleport_01,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_rupacitus ancient_rupacitus\"\r\n\t\"NPCTargetname\" \"45702/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_rupacitus\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"boss_spawn\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"DropItem\" \"3\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_rupacitus_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "45702/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
