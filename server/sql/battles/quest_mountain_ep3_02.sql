insert into cfg_battles (quest_key, sectors) values
('quest_mountain_ep3_02', $json$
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
        "to_sector_no": 8,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 8,
    "map_name": "16h_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 8,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 9,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 9,
    "map_name": "16i_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
