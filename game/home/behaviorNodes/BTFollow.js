class BTFollow {
    constructor(speed, player, safeDist, startDist) {
        this.speed = speed
        this.player = player
        this.safeDist = safeDist
        this.startDist = startDist
    }

    update(gameObject) {

        if (!(this.player instanceof MainGameObject)) {
            this.player = GameObject.find(this.player) ? GameObject.find(this.player) : this.player
            return BehaviorTree.FAILED
        }

        let distance = Mathf.getDistance(gameObject.transform.position, this.player.transform.position)

        if (distance.x > this.startDist) {
            return BehaviorTree.FAILED
        } else if (distance.x < this.safeDist) {
            gameObject.getComponent(RigidBody).velocity.x = 0
            return BehaviorTree.SUCCEEDED
        }

        let direction = this.player.transform.position.x > gameObject.transform.position.x ? 1 : -1

        gameObject.getComponent(RigidBody).velocity.x = this.speed * direction
        gameObject.broadcastMessage("jumpCheck", [direction])
        return BehaviorTree.RUNNING
    }

    reset() {
        
    }
}