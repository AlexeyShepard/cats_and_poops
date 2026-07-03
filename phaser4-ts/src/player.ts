import Phaser from "phaser";

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, 
              x: number, 
              y: number, 
              color: string, 
              texture_key: string,
              collision_size: number) {
    super(scene, x, y, texture_key);

    const graph = scene.add.graphics();
    if (!scene.textures.exists(texture_key)) {
      graph.fillStyle(parseInt(color, 16), 1);
      graph.fillRect(0, 0, 128, 128);
      graph.generateTexture(texture_key, 128, 128);
      graph.destroy();
    }

    this.setTexture(texture_key);
    this.setDisplaySize(128, 128);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setSize(collision_size, collision_size, true)

    this.setCollideWorldBounds(true);
  }
}