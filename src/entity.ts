import Phaser from "phaser";

export class Entity extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, 
              x: number, 
              y: number,
              texture_key: string,
              display_size: number,
              color?: string,
              collision_size?: number) {
    super(scene, x, y, texture_key);

    const graph = scene.add.graphics();
    if (!scene.textures.exists(texture_key)) {
      graph.fillStyle(parseInt(color ?? "#000000", 16), 1);
      graph.fillRect(0, 0, 128, 128);
      graph.generateTexture(texture_key, 128, 128);
      graph.destroy();
    }

    this.setTexture(texture_key);
    this.setDisplaySize(display_size, display_size);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(collision_size, collision_size, true);
    this.setGravityY(100);

    this.setCollideWorldBounds(true);
    this.setOrigin(0.5, 1);
  }
}