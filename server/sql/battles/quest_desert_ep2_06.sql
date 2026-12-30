insert into cfg_battles (quest_key, sectors) values
('quest_desert_ep2_06', $json$
[
  {
    "sector_no": 1,
    "map_name": "15a_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 1,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 3,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 3,
    "map_name": "15c_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 3,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 9,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 9,
    "map_name": "15i_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
