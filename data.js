var APP_DATA = {
  "scenes": [
    {
      "id": "0-overview1",
      "name": "OVERVIEW1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.1429341908039241,
        "pitch": 0.011568554828242483,
        "fov": 1.3412181875493232
      },
      "linkHotspots": [
        {
          "yaw": -0.7721306982463645,
          "pitch": 0.10703218483758548,
          "rotation": 0,
          "target": "1-overview2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-overview2",
      "name": "OVERVIEW2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.6481971555761312,
        "pitch": 0.11559061389947978,
        "fov": 1.3412181875493232
      },
      "linkHotspots": [
        {
          "yaw": 1.9263856183493822,
          "pitch": 0.12246804917916876,
          "rotation": 0,
          "target": "0-overview1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "MIRAWA2_05.07.2026",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
