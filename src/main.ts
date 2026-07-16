// src/main.ts
import Phaser from "phaser";
import { BootScene } from "./game/scenes/BootScene.ts";
import { MainScene } from "./game/scenes/MainScene.ts";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  backgroundColor: "#666666",
  parent: "app",
  scene: [BootScene, MainScene],
  physics: {
    default: "arcade",
    arcade: {
      gravity: { x: 0, y: 200 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    expandParent: true, // растянет #app на весь экран
  },
};

new Phaser.Game(config);