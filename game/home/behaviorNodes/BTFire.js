class BTFire {
    constructor(player, shootTime) {
        this.player = player
        this.shootTime = shootTime
        this.reset()
    }

    update(gameObject) {
        if (!(this.player instanceof MainGameObject)) {
            this.player = GameObject.find(this.player) ? GameObject.find(this.player) : this.player
            return BehaviorTree.FAILED
        }

        let distance = Mathf.getDistance(gameObject.transform.position, this.player.transform.position)

        if (distance.x > 260) {
            if (this.laserGameObject) {
                this.laserGameObject.broadcastMessage("fireLaser", [])
            }
            return BehaviorTree.FAILED
        }

        if (!this.laserGameObject) {
            this.laserGameObject = instantiate(new BetterLaserGameObject(), gameObject.transform.position.clone())
            this.laserGameObject.addComponent(new BetterLaserController(), {gameObjectParent: gameObject})
        }

        if (Time.time > this.startTime + this.shootTime) {
            this.laserGameObject.broadcastMessage("fireLaser", [])
            return BehaviorTree.SUCCEEDED
        }

        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
        this.laserGameObject = undefined
    }
}