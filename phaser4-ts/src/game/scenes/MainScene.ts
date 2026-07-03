// src/game/scenes/MainScene.ts
import Phaser from "phaser";
import { Player } from "../../player";
import whiteCatPng from "../../assets/white_cat.png";
import blackCatPng from "../../assets/black_cat.png";

export class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  black_cat: Player;
  white_cat: Player;

  preload() {
    this.load.image("white_cat_texture", whiteCatPng);
    this.load.image("black_cat_texture", blackCatPng);
  }
  
  create() {
    this.black_cat = new Player(this, 100, 1, "000000", "black_cat_texture", 1000);
    this.white_cat = new Player(this, 1000, 1, "ffffff", "white_cat_texture", 400);
    this.white_cat.setFlipX(true);

    this.initEnvironment();
  }

  update() {

  }

  initEnvironment() {
    let ground = this.add.rectangle(0, 720, 1280, 100, 0x000000, 1);
    ground.setOrigin(0, 1);
    this.physics.add.existing(ground, true);
    this.physics.add.collider(ground, this.black_cat);
    this.physics.add.collider(ground, this.white_cat);
  }
}