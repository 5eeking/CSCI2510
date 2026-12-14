class EnemyGameObject extends GameObject {
   constructor() {
      super("EnemyGameObject", [], "enemy")

      let randEnemy = Mathf.getRandomInteger(1, 2)
      let color = randEnemy == 1 ? "red" : "green"

      this.addComponent(new Polygon(), {fillStyle: color, points:Assets.triangle})
      this.addComponent(new EnemyController())
      this.addComponent(new Stats(), {baseHealth: 100, attack: 10})

      this.addComponent(new Collider())
      this.addComponent(new RigidBody(), {gravity:1200})

      const behaviorTree = new BehaviorTree()

      if (randEnemy == 1) {
         // Melee
         behaviorTree.root = new BTSelector([new BTMelee("Main", 1), new BTFollow(300, "Main", 50, 200), new BTPatrol(200, "Main", 100)])
      } else {
         // Ranged
         behaviorTree.root = new BTSelector([new BTSequence([new BTRun(400, "Main", 100), new BTWait(Mathf.getRandomInteger(1, 3))]), new BTFire("Main", 2), new BTGetCloser(300, "Main", 250, 400), new BTPatrol(200, "Main", 100)])
      }

      this.addComponent(behaviorTree)

      this.transform.scale = new Vector2(15, 15)
   }
}