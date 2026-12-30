insert into cfg_battles (quest_key, sectors) values
('quest_ogre_bloodfist_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "08a",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equal\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"ghostwall_04a_room1,Enable,,0,-1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_04_mboss1,Enable,0,5,-1\"\r\n\t\"OnStartTouch\" \"bgm_ogre,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"ghostwall_equal,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"command,command,telepathy_add_msg tutorial Heroes_Message_Einrach_combat_start,0,1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_ogre bloodfist\"\r\n\t\"NPCTargetname\" \"14530/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_04_mboss1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_point_04abc_room_extra\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"GroupNumber\" \"0\"\r\n\t\"RespawnTime\" \"300\"\r\n\t\"WakeUpDistance\" \"1000\"\r\n\t\"WakeUpHeight\" \"-1\"\r\n\t\"IgnoreDoQuest\" \"0\"\r\n\t\"OnAllSpawnedDead\" \"bgm_ogre,StopSound,,0,-1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
