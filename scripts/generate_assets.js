const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public/assets');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 1. Generate Tiled JSON Map (75x50)
const width = 75;
const height = 50;
const data = [];

// Simple layout: Wall boundary, and some internal rooms
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    // ID 1 is floor, ID 2 is wall
    // Create boundaries
    if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
      data.push(2);
      continue;
    }

    // Create a horizontal hallway at y=25
    if (y >= 23 && y <= 27) {
      data.push(1);
      continue;
    }
    
    // Create a vertical hallway at x=37
    if (x >= 35 && x <= 39) {
      data.push(1);
      continue;
    }

    // Create some walls inside to simulate rooms
    if (x % 15 === 0 || y % 15 === 0) {
      data.push(2); // Wall
    } else {
      data.push(1); // Floor
    }
  }
}

const mapJson = {
  "compressionlevel": -1,
  "height": height,
  "infinite": false,
  "layers": [
    {
      "data": data,
      "height": height,
      "id": 1,
      "name": "Tile Layer 1",
      "opacity": 1,
      "type": "tilelayer",
      "visible": true,
      "width": width,
      "x": 0,
      "y": 0
    }
  ],
  "nextlayerid": 2,
  "nextobjectid": 1,
  "orientation": "orthogonal",
  "renderorder": "right-down",
  "tiledversion": "1.10.2",
  "tileheight": 32,
  "tilesets": [
    {
      "columns": 2,
      "firstgid": 1,
      "image": "tileset.png",
      "imageheight": 32,
      "imagewidth": 64,
      "margin": 0,
      "name": "tileset",
      "spacing": 0,
      "tilecount": 2,
      "tileheight": 32,
      "tilewidth": 32,
      "tiles": [
        {
          "id": 1,
          "properties": [
            {
              "name": "collides",
              "type": "bool",
              "value": true
            }
          ]
        }
      ]
    }
  ],
  "tilewidth": 32,
  "type": "map",
  "version": "1.10",
  "width": width
};

fs.writeFileSync(path.join(publicDir, 'map.json'), JSON.stringify(mapJson, null, 2));
console.log("Map JSON generated successfully.");
