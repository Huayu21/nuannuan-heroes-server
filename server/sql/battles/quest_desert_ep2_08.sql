insert into cfg_battles (quest_key, sectors) values
('quest_desert_ep2_08', $json$
[
  {
    "sector_no": 1,
    "map_name": "15a_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [],
    "targets": []
  },
  {
    "sector_no": 5,
    "map_name": "15e_new",
    "landmark_name": null,
    "entity_scripts": [
      "",
      "{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_skip_cutscene_part_A\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_multiple\"\r\n\t\"targetname\" \"trig_equalquest\"\r\n\t\"StartDisabled\" \"0\"\r\n}\r\n\r\n{\r\n\t\"classname\" \"trigger_once\"\r\n\t\"targetname\" \"trigger_miniroom_a\"\r\n\t\"StartDisabled\" \"1\"\r\n}\r\n"
    ],
    "exits": [],
    "targets": []
  },
  {
    "sector_no": 8,
    "map_name": "15h",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
