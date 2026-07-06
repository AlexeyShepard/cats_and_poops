import Phaser from "phaser";
import { Entity } from "./entity";
import { gameSettings } from "./settings";
import { MainScene } from "./game/scenes/MainScene";

export class Poop extends Entity {

  isAngry: boolean;
  mainScene: MainScene;
  constructor(scene: MainScene, 
              x: number, 
              y: number,
              texture_key: string) {
                
    super(scene, x, y, texture_key, 128, "000000", 100);

    this.mainScene = scene;
    this.isAngry = false;
    this.setOrigin(0.5, 0.5);
    this.setDisplaySize(64, 64)
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(64, 64);
    body.setCircle(32);
    body.updateFromGameObject(); 
    this.setBounce(10, 10); 
    this.setCollideWorldBounds(true);

    body.onWorldBounds = true;
    this.setVelocity(200, -200);
    this.setAngularVelocity(100);       
    this.setMaxVelocity(350, 350);     
    this.setDrag(0); 
    this.setGravityY(0.1);

    this.mainScene.physics.add.collider(this.mainScene.wall, this)

    this.mainScene.physics.add.collider(this.mainScene.whiteCatGround, this, () => {
      this.isAngry = true;
      this.scene.sound.play("poop_fallen", { volume: gameSettings.get("soundEffectVolume")});
      this.setTint(0xff0000); 
      this.scene.time.delayedCall(2000, () => {
        this.clearTint();
        this.setAlpha(1);
        this.isAngry = false;
      });
    });

    this.mainScene.physics.add.collider(this.mainScene.blackCatGround, this, () => {
      this.isAngry = true;
      this.mainScene.sound.play("poop_fallen", { volume: gameSettings.get("soundEffectVolume")});
      this.setTint(0xff0000); 
      this.mainScene.time.delayedCall(2000, () => {
        this.clearTint();
        this.setAlpha(1);
        this.isAngry = false;
      });
    });

    this.mainScene.physics.add.collider(this.mainScene.black_cat, this, () => {
      if (this.isAngry){
        this.mainScene.addScore("white", 1);
        this.mainScene.newRound("black")
      }
      this.mainScene.sound.play("poop_hit", { volume: gameSettings.get("soundEffectVolume")});
      console.log("black_cat hit poop");
    });

    this.mainScene.physics.add.collider(this.mainScene.white_cat, this, () => {
      if (this.isAngry){
        this.mainScene.addScore("black", 1);
        this.mainScene.newRound("white")
        }
        this.mainScene.sound.play("poop_hit", { volume: gameSettings.get("soundEffectVolume") });
        console.log("white_cat hit poop");
      }
    );
  }
}