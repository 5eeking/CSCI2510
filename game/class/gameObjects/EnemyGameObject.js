class BTDoNothing {
    update(gameObject) {
        return BehaviorTree.RUNNING
    }

    reset() {

    }
}

class BTFire {
    update(gameObject) {
        instantiate(new EnemyLaserGameObject(), gameObject.transform.position.clone())
        return BehaviorTree.SUCCEEDED
    }

    reset() {

    }
}

class BTMove {
    constructor(speed, duration) {
        this.speed = speed
        this.duration = duration
        this.reset()
    }

    update(gameObject) {
        if (Time.time > this.startTime + this.duration) {
            return BehaviorTree.SUCCEEDED
        }

        gameObject.transform.position.x += this.speed * Time.deltaTime
        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
    }
}

class EnemyGameObject extends GameObject {
    constructor() {
        super("Enemy", ["Enemy"], "ships")
        //this.addComponent(new EnemyController())
        this.addComponent(new Health(), {health:2})
        this.addComponent(new Polygon(), {fillStyle:"blue", points:Assets.triangle})
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(2, 2)

        const behaviorTree = new BehaviorTree()

        // Build a tree
        // behaviorTree.root = new BTFire()
        // behaviorTree.root = new BTMove(-100, 2)
        // behaviorTree.root = new BTMove(100, 2)

        const sequence = new BTSequence([new BTMove(-100, 2), new BTMove(100, 2)])
        const fireSequence = new BTSequence([new BTWait(1.25), new BTFire()])

        behaviorTree.root = new BTParallel([sequence, fireSequence])

        this.addComponent(behaviorTree)
    }
}