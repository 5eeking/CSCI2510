class WorldBuilderController extends Component {

    skipLength = 440
    currentPosition
    halfWorldSize = Math.floor(Globals.worldSize / 2)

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

        // this.currentPosition = -(Globals.worldSize / 2) * this.skipLength
        // for (const index in new Range(Globals.worldSize)) {
        //     this.presetOne(this.currentPosition)
        //     this.currentPosition += this.skipLength
        // }
    }

    update() {

    }

    choosePreset() {
        let randInt = Mathf.getRandomInteger(1, 2)
        console.log(randInt)

        switch (randInt) {
            case 1:
                this.presetOne(this.currentPosition, Mathf.getRandomInteger(-50, 50))
                break
            case 2:
                this.presetTwo(this.currentPosition, Mathf.getRandomInteger(-50, 50))
                break
        }
    }

    presetOne(position, randInt) {
        instantiate(new BattlefieldGroundGameObject(), new Vector2(position, window.innerHeight/2 + randInt))
        instantiate(new GroundTextureGameObject(), new Vector2(position - 109, window.innerHeight/2 + randInt))
        instantiate(new GroundTextureGameObject(), new Vector2(position + 109, window.innerHeight/2 + randInt))
    }

    presetTwo(position, randInt) {
        instantiate(new BattlefieldGroundGameObject(), new Vector2(position, window.innerHeight/2 + randInt))
        instantiate(new GroundTextureGameObject(), new Vector2(position - 109, window.innerHeight/2 + randInt))
        instantiate(new GroundTextureGameObject(), new Vector2(position + 109, window.innerHeight/2 + randInt))
        instantiate(new EnemyGameObject(), new Vector2(position, -30 + randInt))
        instantiate(new EnemyGameObject(), new Vector2(position - 50, -30 + randInt))
        instantiate(new EnemyGameObject(), new Vector2(position + 50, -30 + randInt))
    }
}