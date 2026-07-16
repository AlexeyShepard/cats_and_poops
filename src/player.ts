import Phaser from "phaser";
import { Entity } from "./entity";

export class Player extends Entity {

  controls: Function;
  
  constructor(scene: Phaser.Scene, 
              x: number, 
              y: number, 
              color: string, 
              texture_key: string,
              collision_size: number,
              controls: Function) {

    super(scene, x, y, texture_key, 128, color, collision_size);

    this.controls = controls;
  }
}