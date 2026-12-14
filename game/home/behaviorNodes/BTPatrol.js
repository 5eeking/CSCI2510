class BTPatrol {
    constructor(speed, player, stopDistance) {
        this.speed = speed
        this.player = player
        this.stopDistance = stopDistance
        this.reset()
    }

    update(gameObject) {

        if (!(this.player instanceof MainGameObject)) {
            this.player = GameObject.find(this.player) ? GameObject.find(this.player) : this.player
            return BehaviorTree.FAILED
        }

        if (Time.time > this.startTime + this.duration) {
            gameObject.getComponent(RigidBody).velocity.x = 0
            return BehaviorTree.SUCCEEDED
        }

        let distance = Mathf.getDistance(gameObject.transform.position, this.player.transform.position)

        if (distance.x < this.stopDistance) {
            return BehaviorTree.FAILED
        }

        gameObject.getComponent(RigidBody).velocity.x = this.speed * this.direction
        gameObject.broadcastMessage("jumpCheck", [this.direction])
        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
        this.direction = Mathf.getRandomInteger(-1, 1)
        this.duration = Math.random()
    }
}