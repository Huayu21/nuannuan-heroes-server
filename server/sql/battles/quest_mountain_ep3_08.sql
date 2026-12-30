insert into cfg_battles (quest_key, sectors) values
('quest_mountain_ep3_08', $json$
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
        "to_sector_no": 12,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 12,
    "map_name": "16m_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 12,
        "trigger_name": "changelevel_trigger1",
        "to_sector_no": 12,
        "landmark_name": "landmark"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 12,
    "map_name": "16n_new",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [],
    "targets": []
  }
]
$json$);
