insert into cfg_battles (quest_key, sectors) values
('quest_mountain_ep3_05', $json$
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
        "to_sector_no": 12,
        "landmark_name": "spawn_16l_1"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 12,
    "map_name": "16l_night",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 12,
        "trigger_name": "changelevel_16o_night",
        "to_sector_no": 12,
        "landmark_name": "spawn_16o_2"
      }
    ],
    "targets": []
  },
  {
    "sector_no": 12,
    "map_name": "16O_night",
    "landmark_name": null,
    "entity_scripts": [
      ""
    ],
    "exits": [
      {
        "from_sector_no": 12,
        "trigger_name": "changelevel_16l_night",
        "to_sector_no": 12,
        "landmark_name": "spawn_16l_2"
      }
    ],
    "targets": []
  }
]
$json$);
