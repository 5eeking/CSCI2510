class BehaviorTree extends Component {
    static RUNNING = 0
    static FAILED = 1
    static SUCCEEDED = 2

    root

    update() {
        this.root.update(this.gameObject)
    }
}

class BTSequence {
    constructor(children) {
        this.children = children
        this.reset()
    }

    update(gameObject) {
        const result = this.children[this.index].update(gameObject)
        if (result == BehaviorTree.RUNNING) {
            return BehaviorTree.RUNNING
        } else if (result == BehaviorTree.FAILED) {
            this.reset()
            return BehaviorTree.FAILED
        } else {
            this.index = (this.index + 1) % this.children.length
            this.children[this.index].reset()
        }

        if (this.index == this.children.length - 1) {
            return BehaviorTree.SUCCEEDED
        }
    }

    reset() {
        this.index = 0
        this.children[this.index].reset()
    }
}

class BTParallel {
    constructor(children, successRequired = 0, failureRequired = 1) {
        this.children = children
        this.successRequired = successRequired != 0 ? successRequired : this.children.length
        this.failureRequired = failureRequired
        this.results = [undefined] * this.children.length
    }

    update(gameObject) {
        for (let i = 0; i < this.children.length; i++) {
            if ([BehaviorTree.SUCCEEDED, BehaviorTree.FAILED].some(sub => this.results[i] == sub)) {
                continue
            }
            this.results[i] = this.children[i].update(gameObject)
        }

        let success = this.results.filter(r=>r == BehaviorTree.SUCCEEDED).length
        let failure = this.results.filter(r=>r == BehaviorTree.FAILED).length

        if (success >= this.successRequired) {
            this.reset()
            return BehaviorTree.SUCCEEDED
        }
        if (failure >= this.failureRequired) {
            this.reset()
            return BehaviorTree.FAILED
        }
        return BehaviorTree.RUNNING
    }

    reset() {
        this.children.forEach(c=>c.reset())
    }
}

class BTSelector {
    constructor(children) {
        this.children = children
        this.reset()
    }

    update(gameObject) {
        const result = this.children[this.index].update(gameObject)
        if (result == BehaviorTree.RUNNING) {
            return BehaviorTree.RUNNING
        } else if (result == BehaviorTree.SUCCEEDED) {
            this.reset()
            return BehaviorTree.SUCCEEDED
        } else {
            this.index = (this.index + 1) % this.children.length
            this.children[this.index].reset()
        }

        if (this.index == this.children.length - 1) {
            return BehaviorTree.FAILED
        }
    }

    reset() {
        this.index = 0
        this.children[this.index].reset()
    }
}

class BTWait {
    constructor(duration) {
        this.duration = duration
        this.reset()
    }

    update(gameObject) {
        if (Time.time > this.startTime + this.duration) {
            return BehaviorTree.SUCCEEDED
        }
        return BehaviorTree.RUNNING
    }

    reset() {
        this.startTime = Time.time
    }
}