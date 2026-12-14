class GenericLevel extends Scene {
    constructor() {
        super()
        let mainGameObject = this.instantiate(new MainGameObject(), new Vector2(0, -30))
        mainGameObject.addComponent(new UpdateComponent())
        let playerInside = this.instantiate(new MainInsideGameObject(), new Vector2(0, 0))
        playerInside.transform.setParent(mainGameObject.transform)
        let healthBar = this.instantiate(new HealthBarGameObject(), new Vector2(0, 0))
        healthBar.addComponent(new HealthBarController(), {parent: mainGameObject})

        let dashBar = this.instantiate(new DashGameObject())
        dashBar.transform.setPosition(new Vector2(1, 1), new Vector2(1, 1), new Vector2(-110, -25), new Vector2(-10, -20), true)

        let dashText = this.instantiate(new DashTextGameObject())
        dashText.transform.setPosition(new Vector2(1, 1), new Vector2(1, 1), new Vector2(-6, -34), new Vector2(-3, -30), true)

        let experienceBar = this.instantiate(new ExperienceBarGameObject())
        experienceBar.transform.setPosition(new Vector2(0.5, 1), new Vector2(0.5, 1), new Vector2(-50, -10), new Vector2(50, -5), true)

        let levelText = this.instantiate(new LevelTextGameObject())
        levelText.transform.setPosition(new Vector2(0.5, 1), new Vector2(0.5, 1), new Vector2(-2, -34), new Vector2(2, -30), true)
    }
}