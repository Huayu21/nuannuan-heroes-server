insert into cfg_battles (quest_key, sectors) values
('quest_mountain_ep3_06', $json$
[
  {
    "sector_no": 1,
    "map_name": "16a_new",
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
    "map_name": "16c_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 3,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 5,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 5,
    "map_name": "16e_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
