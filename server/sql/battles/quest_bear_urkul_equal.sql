insert into cfg_battles (quest_key, sectors) values
('quest_bear_urkul_equal', $json$
[
  {
    "sector_no": 1,
    "map_name": "06_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"prop_physics_multiplayer\"\r\n\t\"entityname\" \"stage5_rare\"\r\n\t\"model\" \"models/prop/junk/uniquepot01.mdl\"\r\n\t\"origin\" \"11060 1152 817\"\r\n\t\"spawnflags\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"mining_rock\"\r\n\t\"entityname\" \"ore_ep5\"\r\n\t\"model\" \"models/prop/junk/unique_rock03.mdl\"\r\n\t\"origin\" \"13384 888 792\"\r\n\t\"spawnflags\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room_1a,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_room_1b\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room_1b,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_urukul_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_mboss_yeti,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg tutorial GameUI_Heroes_06_boss_cornerquest_1,10,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss_1\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"npc_template_maker_room1_boss,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg tutorial GameUI_Heroes_06_boss_cornerquest_2,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_1_urkulhit\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg Portal GameUI_Heroes_06_boss_cornerquest_urkul_1,0,-1\"\r\n\t\"OnStartTouch\" \"trigger_urukul_1,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_2_urkulhit\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg Portal GameUI_Heroes_06_boss_cornerquest_urkul_1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_3_urkulhit\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg Portal GameUI_Heroes_06_boss_cornerquest_urkul_1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_4_urkulhit\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg Portal GameUI_Heroes_06_boss_cornerquest_urkul_1,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg tutorial GameUI_Heroes_06_boss_cornerquest_3,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_notice_3\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_1,Command,telepathy_add_msg tutorial GameUI_Heroes_06_boss_cornerquest_4,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp high\"\r\n\t\"NPCTargetname\" \"27401/Target\"\r\n\t\"CurrentSpawnCount\" \"30\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1a\"\r\n\t\"MaxNPCCount\" \"30\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"10\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_wisp high\"\r\n\t\"NPCTargetname\" \"27402/Target\"\r\n\t\"CurrentSpawnCount\" \"30\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room_1b\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"spawn_room_1b\"\r\n\t\"MaxNPCCount\" \"30\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"10\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n",
      "{\r\n\t\"templateName\" \"npc_bear urkul_normal\"\r\n\t\"NPCTargetname\" \"27403/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"npc_template_maker_room1_boss\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss_1\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_mboss_yeti,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "27401/Target",
        "target_value": 4
      },
      {
        "target_name": "27402/Target",
        "target_value": 4
      },
      {
        "target_name": "27403/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
