class BTMelee {
    constructor(player, hitTime) {
        this.player = player
        this.hitTime = hitTime
        this.speed = 15
        this.reset()
    }

    update(gameObject) {
        if (!(this.player instanceof MainGameObject)) {
            this.player = GameObject.find(this.player) ? GameObject.find(this.player) : this.player
            return BehaviorTree.FAILED
        }

        let distance = Mathf.getDistance(gameObject.transform.position, this.player.transform.position)

        if (distance.x > 60) {
            return BehaviorTree.FAILED
        }

        if (Time.time > this.startTime + this.hitTime) {
            this.loopStart = true
        }

        if (this.loopStart) {
            let direction = this.player.transform.position.x > gameObject.transform.position.x ? 1 : -1
            if (this.loopAmount > 0) {
                gameObject.getComponent(RigidBody).velocity.x = this.speed * direction
            } else if (this.loopAmount > -4) {
                gameObject.getComponent(RigidBody).velocity.x = this.speed * -direction
            } else {
                this.player.broadcastMessage("hitPlayer", [gameObject.getComponent(Stats).attack])
                return BehaviorTree.SUCCEEDED
            }
            this.loopAmount--
        }

        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
        this.loopAmount = 5
        this.loopStart = false
    }
}