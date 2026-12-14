class BTRun {
    constructor(speed, player, startDistance) {
        this.speed = speed
        this.player = player
        this.startDistance = startDistance
        this.reset()
    }

    update(gameObject) {

        if (!(this.player instanceof MainGameObject)) {
            this.player = GameObject.find(this.player) ? GameObject.find(this.player) : this.player
            return BehaviorTree.FAILED
        }

        if (Mathf.getDistance(gameObject.transform.position, this.player.transform.position).x > this.startDistance) {
            return BehaviorTree.FAILED
        }

        if (Time.time > this.startTime + this.duration) {
            gameObject.getComponent(RigidBody).velocity.x = 0
            return BehaviorTree.SUCCEEDED
        }

        let direction

        if (this.player.transform.position.x > gameObject.transform.position.x) {
            direction = -1
        } else {
            direction = 1
        }
        
        gameObject.getComponent(RigidBody).velocity.x = this.speed * direction
        gameObject.broadcastMessage("jumpCheck", [direction])
        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
        this.duration = Mathf.getRandomInteger(1, 3)
    }
}