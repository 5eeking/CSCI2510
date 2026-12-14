class WorldBuilderController extends Component {

    skipLength = 440
    currentPosition
    halfWorldSize = Math.floor(Globals.worldSize / 2)
    startTime = Time.time

    start() {

        this.presetOne(0, 0)

        this.currentPosition = -this.skipLength
        for (let i = 0; i < this.halfWorldSize; i++) {
            this.choosePreset()
            this.currentPosition -= this.skipLength
        }

        this.currentPosition = this.skipLength
        for (let i = 0; i < this.halfWorldSize; i++) {
            this.choosePreset()
            this.currentPosition += this.skipLength
        }
    }

    update() {
        if (Time.time > this.startTime + (Globals.worldSize * 4)) {
            let groundGameObjects = GameObject.findGameObjectsWithTag("battleGround")
            for (const go of groundGameObjects) {
                let randChance = Math.random()
                if (randChance > 0.8) {
                    let groundVariation = go.getComponent(GroundVariation).variation
                    this.spawnEnemies(go.transform.position.clone().x, groundVariation)
                }
            }
            this.startTime = Time.time
        }
    }

    choosePreset() {
        let randInt = Mathf.getRandomInteger(1, 2)
        let variation = 20

        switch (randInt) {
            case 1:
                this.presetOne(this.currentPosition, Mathf.getRandomInteger(-variation, variation))
                break
            case 2:
                this.presetTwo(this.currentPosition, Mathf.getRandomInteger(-variation, variation))
                break
        }
    }

    presetOne(position, randInt) {
        let ground = instantiate(new BattlefieldGroundGameObject(), new Vector2(position, Engine.canvas.height/2 + randInt))
        ground.broadcastMessage("changeVariation", [randInt])
        instantiate(new GroundTextureGameObject(), new Vector2(position - 109, Engine.canvas.height/2 + randInt))
        instantiate(new GroundTextureGameObject(), new Vector2(position + 109, Engine.canvas.height/2 + randInt))
    }

    presetTwo(position, randInt) {
        let randEnemies = Mathf.getRandomInteger(1, 3)
        let ground = instantiate(new BattlefieldGroundGameObject(), new Vector2(position, Engine.canvas.height/2 + randInt))
        ground.broadcastMessage("changeVariation", [randInt])
        instantiate(new GroundTextureGameObject(), new Vector2(position - 109, Engine.canvas.height/2 + randInt))
        instantiate(new GroundTextureGameObject(), new Vector2(position + 109, Engine.canvas.height/2 + randInt))
        for (let i = 0; i < randEnemies; i++) {
            let enemy = instantiate(new EnemyGameObject(), new Vector2(position + Mathf.getRandomInteger(-50, 50), -30 + randInt))
            let healthBar = instantiate(new HealthBarGameObject(), new Vector2(0, 0))
            healthBar.addComponent(new HealthBarController(), {parent: enemy})
        }
    }

    spawnEnemies(position, randInt) {
        let randEnemies = Mathf.getRandomInteger(1, 3)
        for (let i = 0; i < randEnemies; i++) {
            let enemy = instantiate(new EnemyGameObject(), new Vector2(position + Mathf.getRandomInteger(-50, 50), -30 + randInt))
            let healthBar = instantiate(new HealthBarGameObject(), new Vector2(0, 0))
            healthBar.addComponent(new HealthBarController(), {parent: enemy})
        }
    }
}