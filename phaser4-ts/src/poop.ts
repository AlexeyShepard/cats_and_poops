import Phaser from "phaser";
import { Entity } from "./entity";

export class Poop extends Entity {

  isAngry: boolean;

  constructor(scene: Phaser.Scene, 
              x: number, 
              y: number,
              texture_key: string) {
                
    super(scene, x, y, texture_key, 128, "000000", 100);


    this.isAngry = false;
    this.setOrigin(0.5, 0.5);
    this.setDisplaySize(64, 64)
    this.body.setSize(64, 64);
    this.body.setCircle(32);
    this.body.updateFromGameObject(); 
    this.setBounce(10, 10); 
    this.setCollideWorldBounds(true);

    (this.body as Phaser.Physics.Arcade.Body).onWorldBounds = true;
    this.setVelocity(200, -200);
    this.setAngularVelocity(100);       
    this.setMaxVelocity(350, 350);     
    this.setDrag(0); 
    this.setGravityY(0.1);
  }
}