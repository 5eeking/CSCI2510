class Stats extends Component {
    baseHealth
    health
    attack

    minusHealth = 0

    update() {
        if (this.gameObject instanceof MainGameObject) {
            this.health = (this.baseHealth + Globals.playerHealthPoints * 15) - this.minusHealth
            this.attack = (this.attack + Globals.playerAttackPoints * 5)
        } else {
            this.health = (this.baseHealth + Globals.playerAttackPoints * 10) - this.minusHealth
            this.attack = (this.attack + Globals.playerAttackPoints * 2)
        }
    }

    changeHealth(amount) {
        this.minusHealth = this.minusHealth + amount
    }
}