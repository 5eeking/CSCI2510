class EnemyGameObject extends GameObject {
   constructor() {
       super("EnemyGameObject", [], "enemy")
       this.addComponent(new Polygon(), {fillStyle: "red", points:Assets.triangle})
       this.addComponent(new EnemyController())

       this.addComponent(new Collider())
        this.addComponent(new RigidBody(), {gravity:1200})

       this.transform.scale = new Vector2(15, 15)
   }
}