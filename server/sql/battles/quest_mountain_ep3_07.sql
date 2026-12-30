insert into cfg_battles (quest_key, sectors) values
('quest_mountain_ep3_07', $json$
[
  {
    "sector_no": 1,
    "map_name": "16a_night",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "changelevel_16b_night",
        "to_sector_no": 6,
        "landmark_name": "spawn_16f_1"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 6,
    "map_name": "16f_night",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 6,
        "trigger_name": "changelevel_16g_night",
        "to_sector_no": 7,
        "landmark_name": "spawn_16g_1"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 7,
    "map_name": "16g_night",
    "landmark_name": null,
    "entity_scripts": [
      "",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trig_muspell_start\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [
      {
        "from_sector_no": 7,
        "trigger_name": "changelevel_16f_night",
        "to_sector_no": 6,
        "landmark_name": "spawn_16f_2"
      }
    ],
    "targets": []
  }
]
$json$);
