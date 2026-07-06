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


export class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  whiteCatScore = 0;
  blackCatScore = 0;

  soundEffectVolume = 0; // 0.4;
  backgroundMusicVolume = 0; // 0.5;

  black_cat: Player;
  white_cat: Player;
  poop: Poop;

  scoreText: Phaser.GameObjects.Text;
  environment: Phaser.GameObjects.Group;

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
  }

  update() {
    this.black_cat.controls();
    this.white_cat.controls();
  }

  initEnvironment() {

    this.poop = new Poop(this, 645, 1, "poop_texture");

    const background = this.add.image(640, 360, "background_texture");
    background.setDepth(-10)
    background.setDisplaySize(1280, 720);

    const wall_txt = this.add.image(635, 470, "wall_texture");
    wall_txt.setDepth(10)
    wall_txt.setDisplaySize(600, 500);

    const ground_txt = this.add.image(630, 590, "ground_texture");
    ground_txt.setDepth(20)
    ground_txt.setDisplaySize(1400, 720);

    let wall = this.add.rectangle(635, 645, 10, 300, 0x000000, 1);

    let white_cat_ground = this.add.rectangle(1000, 670, 700, 100, 0xffffff, 0);
    let black_cat_ground = this.add.rectangle(0, 720, 1250, 200, 0x000000, 0);
    white_cat_ground.setDepth(100);
    black_cat_ground.setDepth(100);

    this.physics.add.existing(white_cat_ground, true);
    this.physics.add.existing(black_cat_ground, true);
    this.physics.add.collider(white_cat_ground, this.white_cat);
    this.physics.add.collider(black_cat_ground, this.black_cat);

    this.physics.add.collider(white_cat_ground, this.poop, () => {
      this.poop.isAngry = true;
      this.sound.play("poop_fallen", { volume: this.soundEffectVolume });
      this.poop.setTint(0xff0000); 
      this.time.delayedCall(2000, () => {
        this.poop.clearTint();
        this.poop.setAlpha(1);
        this.poop.isAngry = false;
      });
      console.log("poop fallen");
    });

    this.physics.add.collider(black_cat_ground, this.poop, () => {
      this.poop.isAngry = true;
      this.sound.play("poop_fallen", { volume: this.soundEffectVolume });
      this.poop.setTint(0xff0000); 
      this.time.delayedCall(2000, () => {
        this.poop.clearTint();
        this.poop.setAlpha(1);
        this.poop.isAngry = false;
      });
      console.log("poop fallen");
    });

    wall.setOrigin(0, 1);
    this.physics.add.existing(wall, true);
    this.physics.add.collider(wall, this.black_cat);
    this.physics.add.collider(wall, this.white_cat);  
    this.physics.add.collider(wall, this.poop);

    this.physics.add.collider(this.black_cat, this.poop, () => {
      if (this.poop.isAngry){
        this.addScore("white", 1);
        this.newRound("black")
      }
      this.sound.play("poop_hit", { volume: this.soundEffectVolume });
      console.log("black_cat hit poop");
    });

    this.physics.add.collider(this.white_cat, this.poop,
      () => {
        if (this.poop.isAngry){
          this.addScore("black", 1);
          this.newRound("white")
        }
        this.sound.play("poop_hit", { volume: this.soundEffectVolume });
        console.log("white_cat hit poop");
      }
    );

     this.sound.play("background_music", { loop: true , volume: this.backgroundMusicVolume });
  }

  initPlayers() {

    const cursor = this.input.keyboard.createCursorKeys();

    type WasdKeys = {
      w: Phaser.Input.Keyboard.Key;
      a: Phaser.Input.Keyboard.Key;
      s: Phaser.Input.Keyboard.Key;
      d: Phaser.Input.Keyboard.Key;
    };

    const wasd = this.input.keyboard.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
    }) as WasdKeys;

    this.black_cat = new Player(this, 100, 620, "000000", "black_cat_texture", 950, () => {
      if (wasd.a.isDown) {
        this.black_cat.setVelocityX(-320);
        this.black_cat.setFlipX(true);
      } else if (wasd.d.isDown) {
        this.black_cat.setVelocityX(320);
        this.black_cat.setFlipX(false);
      } else {
        this.black_cat.setVelocityX(0);
      }
      if (wasd.w.isDown && this.black_cat.body.blocked.down) {
        this.black_cat.setVelocityY(-300);
      }
    });
    
    this.white_cat = new Player(this, 1000, 620, "ffffff", "white_cat_texture", 400, () => {
      if (cursor.left.isDown) {
        this.white_cat.setVelocityX(-320);
        this.white_cat.setFlipX(true);
      } else if (cursor.right.isDown) {
        this.white_cat.setVelocityX(320);
        this.white_cat.setFlipX(false);
      } else {
        this.white_cat.setVelocityX(0);
      }
      if (cursor.up.isDown && this.white_cat.body.blocked.down) {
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

    this.poop.setPosition(645, 1);
    this.poop.isAngry = false;
    this.poop.setAlpha(1);
    this.poop.setTint(0xffffff);
    this.poop.setVelocity(xForce, 200);
    this.poop.setGravity(0, 0);
    this.poop.setGravityY(0);
    this.poop.setGravityX(0);
    this.poop.setGravity(0, 0);
  }
}