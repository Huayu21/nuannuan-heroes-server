insert into cfg_battles (quest_key, sectors) values
('quest_special_glasgavelen_120', $json$
[
  {
    "sector_no": 1,
    "map_name": "10_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_start2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_ep8_glasgavelen,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss_spawn\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_01,command,telepathy_add_msg tutorial GameUI_Heroes_EP8_Part2_Tutorial_Javelin_Get_1,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_02,command,telepathy_add_msg tutorial GameUI_Heroes_EP8_Part2_Tutorial_Javelin_Get_2,6,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_javelin\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_single_1,command,cc_set_sub_weapon javelin_piercing_catacomb 1,0,-1\"\r\n\t\"OnStartTouch\" \"get_item_1,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"get_item_1,StopSound,0,0.5,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_single_1,command,cl_world_fov_ratio 1.2,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"2nd_floor_bridge_trig_a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_cutscene_start,Enable,0,0,-1\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_glasgavelen special\"\r\n\t\"NPCTargetname\" \"56101/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_ep8_glasgavelen,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "56101/Target",
        "target_value": 4
      }
    ]
  },
  {
    "sector_no": 99,
    "map_name": "10_boss",
    "landmark_name": null,
    "entity_scripts": [
      "{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trigger_multiple_1\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnNumTouchingPlayersChanged\" \"changelevel_trigger,NumTouchingPlayersChanged,,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_start2\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"bgm_ep8_glasgavelen,PlaySound,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_boss_spawn\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"OnStartTouch\" \"room_1a,Enable,0,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_01,command,telepathy_add_msg tutorial GameUI_Heroes_EP8_Part2_Tutorial_Javelin_Get_1,0,-1\"\r\n\t\"OnStartTouch\" \"clintcommand_telepathy_02,command,telepathy_add_msg tutorial GameUI_Heroes_EP8_Part2_Tutorial_Javelin_Get_2,6,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_javelin\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OncePerPlayer\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_single_1,command,cc_set_sub_weapon javelin_piercing_catacomb 1,0,-1\"\r\n\t\"OnStartTouch\" \"get_item_1,PlaySound,0,0,-1\"\r\n\t\"OnStartTouch\" \"get_item_1,StopSound,0,0.5,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_cutscene_start\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"clintcommand_single_1,command,cl_world_fov_ratio 1.2,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"2nd_floor_bridge_trig_a\"\r\n\t\"StartDisabled\" \"0\"\r\n\t\"OnStartTouch\" \"trigger_cutscene_start,Enable,0,0,-1\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_teleport_point\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n",
      "{\r\n\t\"templateName\" \"npc_glasgavelen special\"\r\n\t\"NPCTargetname\" \"56102/Target\"\r\n\t\"CurrentSpawnCount\" \"1\"\r\n\t\"RespawnSpawnCount\" \"1\"\r\n\t\"RespawnTime\" \"-1\"\r\n\t\"classname\" \"npc_template_maker\"\r\n\t\"targetname\" \"room_1a\"\r\n\t\"StartDisabled\" \"1\"\r\n\t\"DestinationGroup\" \"npc_spawn_point_boss\"\r\n\t\"MaxNPCCount\" \"1\"\r\n\t\"MaxLiveChildren\" \"1\"\r\n\t\"SpawnFrequency\" \"0.8\"\r\n\t\"SpawnElite\" \"0\"\r\n\t\"DropItem\" \"3\"\r\n\t\"OnAllSpawnedDead\" \"bgm_ep8_glasgavelen,StopSound,1,0,1\"\r\n\t\"IsDamageContributionTarget\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": [
      {
        "target_name": "56102/Target",
        "target_value": 4
      }
    ]
  }
]
$json$);
