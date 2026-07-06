// src/game/scenes/MainScene.ts
import Phaser from "phaser";
import { Player } from "../../player";
import { Poop } from "../../poop";
import whiteCatPng from "../../assets/white_cat.png";
import blackCatPng from "../../assets/black_cat.png";   
import poopPng from "../../assets/poop.png";
import backGroundPng from "../../assets/background.jpeg";
import wallPng from "../../assets/wall.png";
import groundPng from "../../assets/ground.png";
import bgMusic from "../../assets/music/background_music.mp3";  
import poopHit from "../../assets/music/poop_hit.mp3";    
import poopFallen from "../../assets/music/poop_fallen.mp3";
import { gameSettings } from "../../settings";

export class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  whiteCatScore = 0;
  blackCatScore = 0;

  black_cat!: Player;
  white_cat!: Player;
  poops: Poop[] = [];

  whiteCatGround!: Phaser.GameObjects.Rectangle;
  blackCatGround!: Phaser.GameObjects.Rectangle;
  wall!: Phaser.GameObjects.Rectangle;

  scoreText!: Phaser.GameObjects.Text;
  environment!: Phaser.GameObjects.Group;

  preload() {
    this.load.image("white_cat_texture", whiteCatPng);
    this.load.image("black_cat_texture", blackCatPng);
    this.load.image("poop_texture", poopPng);
    this.load.image("background_texture", backGroundPng); 
    this.load.image("wall_texture", wallPng);
    this.load.image("ground_texture", groundPng); 
    this.load.audio("background_music", bgMusic);
    this.load.audio("poop_hit", poopHit); 
    this.load.audio("poop_fallen", poopFallen);
  }
  
  create() {
    this.initPlayers();
    this.initEnvironment();
    this.drawUI();
    this.startPoopSpawner();
  }

  update() {
    this.black_cat.controls();
    this.white_cat.controls();
  }

  initEnvironment() {
    const background = this.add.image(640, 360, "background_texture");
    background.setDepth(-10)
    background.setDisplaySize(1280, 720);

    const wall_txt = this.add.image(635, 470, "wall_texture");
    wall_txt.setDepth(10)
    wall_txt.setDisplaySize(600, 500);

    const ground_txt = this.add.image(630, 590, "ground_texture");
    ground_txt.setDepth(20)
    ground_txt.setDisplaySize(1400, 720);

    this.wall = this.add.rectangle(635, 645, 10, 300, 0x000000, 1);

    this.whiteCatGround = this.add.rectangle(1000, 670, 700, 100, 0xffffff, 0);
    this.blackCatGround = this.add.rectangle(0, 720, 1250, 200, 0x000000, 0);
    this.whiteCatGround.setDepth(100);
    this.blackCatGround.setDepth(100);

    this.poops.push(new Poop(this, 645, 1, "poop_texture"));

    this.physics.add.existing(this.whiteCatGround, true);
    this.physics.add.existing(this.blackCatGround, true);
    this.physics.add.collider(this.whiteCatGround, this.white_cat);
    this.physics.add.collider(this.blackCatGround, this.black_cat);

    this.wall.setOrigin(0, 1);
    this.physics.add.existing(this.wall, true);
    this.physics.add.collider(this.wall, this.black_cat);
    this.physics.add.collider(this.wall, this.white_cat); 

    this.sound.play("background_music", { loop: true , volume: gameSettings.get("backgroundMusicVolume") });
  }

  initPlayers() {

    const keyboard = this.input.keyboard;
    if (!keyboard) return;

    const cursor = keyboard.createCursorKeys();

    type WasdKeys = {
      w: Phaser.Input.Keyboard.Key;
      a: Phaser.Input.Keyboard.Key;
      s: Phaser.Input.Keyboard.Key;
      d: Phaser.Input.Keyboard.Key;
    };

    const wasd = keyboard.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
    }) as WasdKeys;

    this.black_cat = new Player(this, 100, 620, "000000", "black_cat_texture", 950, () => {
      const blackCatBody = this.black_cat.body as Phaser.Physics.Arcade.Body;
      if (wasd.a.isDown) {
        this.black_cat.setVelocityX(-320);
        this.black_cat.setFlipX(true);
      } else if (wasd.d.isDown) {
        this.black_cat.setVelocityX(320);
        this.black_cat.setFlipX(false);
      } else {
        this.black_cat.setVelocityX(0);
      }
      if (wasd.w.isDown && blackCatBody.blocked.down) {
        this.black_cat.setVelocityY(-300);
      }
    });
    
    this.white_cat = new Player(this, 1000, 620, "ffffff", "white_cat_texture", 400, () => {
      const whiteCatBody = this.white_cat.body as Phaser.Physics.Arcade.Body;
      if (cursor.left.isDown) {
        this.white_cat.setVelocityX(-320);
        this.white_cat.setFlipX(true);
      } else if (cursor.right.isDown) {
        this.white_cat.setVelocityX(320);
        this.white_cat.setFlipX(false);
      } else {
        this.white_cat.setVelocityX(0);
      }
      if (cursor.up.isDown && whiteCatBody.blocked.down) {
        this.white_cat.setVelocityY(-300);
      }
    });

    this.white_cat.setFlipX(true);

  }

  drawUI() {
    this.scoreText = this.add.text(520, 50, "0:0", { fontSize: "128px", color: "#ffffff" });
    this.scoreText.setDepth(1000).setScrollFactor(0);
  }

  updateUI() {
    this.scoreText.setText(`${this.blackCatScore}:${this.whiteCatScore}`);
  }

  addScore(cat: "black" | "white", score: number) {
    if (cat === "black") {
        this.blackCatScore += score;
    } else if (cat === "white") {
        this.whiteCatScore += score;
    }
    this.updateUI();
  }

  newRound(looseRound: "white" | "black" | "none") {

    let xForce = 0;
    if (looseRound === "white") {
      xForce = -200;
    } else if (looseRound === "black") {
      xForce = 200;
    }

    this.poops.forEach(poop => poop.destroy());
    this.poops = [];
    this.poops.push(new Poop(this, 645, 1, "poop_texture"));
    this.poops[0].setPosition(645, 1);
    this.poops[0].isAngry = false;
    this.poops[0].setAlpha(1);
    this.poops[0].setTint(0xffffff);
    this.poops[0].setVelocity(xForce, 200);
    this.poops[0].setGravity(0, 0);
    this.poops[0].setGravityY(0);
    this.poops[0].setGravityX(0);
    this.poops[0].setGravity(0, 0);
  }

  startPoopSpawner() {
    this.time.addEvent({
      delay: 10000,
      callback: () => {
        let createdPoop = new Poop(this, 645, 1, "poop_texture") as Poop;
        this.poops.push(createdPoop)
        const xForce = [200, -200][Phaser.Math.Between(0, 1)];
        createdPoop.setVelocity(xForce, 200);
      },
      loop: true,
    });
  }
}