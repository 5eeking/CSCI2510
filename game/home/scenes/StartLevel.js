class StartLevel extends Scene {
    constructor() {
        super("blue")
        
        const background = this.instantiate(new StartBackgroundGameObject())
        background.transform.setPosition(new Vector2(-0.5, -0.5), new Vector2(-0.5, -0.5), new Vector2(0, 0), new Vector2(550, 2000))

        const startButtonHighlight = this.instantiate(new StartButtonGameObject(), new Vector2(0, 0))
        startButtonHighlight.transform.setPosition(new Vector2(0, 0.5), new Vector2(0, 0.5), new Vector2(0, -20), new Vector2(420, 20), true)
        startButtonHighlight.getComponent(Polygon).fillStyle = "white"
        startButtonHighlight.tags.push("highlight")

        const startButton = this.instantiate(new StartButtonGameObject(), new Vector2(0, 0), 0, 1)
        startButton.transform.setPosition(new Vector2(0, 0.5), new Vector2(0, 0.5), new Vector2(0, -20), new Vector2(400, 20), true)
        startButton.transform.z = 1
        startButton.addComponent(new Collider(), {isTrigger: true})
        startButton.addComponent(new StartButtonController())

        const startButtonText = this.instantiate(new StartButtonTextGameObject())
        startButtonText.transform.setPosition(new Vector2(0, 0.5), new Vector2(0, 0.5), new Vector2(70, 4), new Vector2(74, 8), true)

        const gameName = this.instantiate(new GameNameTextGameObject())
        gameName.transform.setPosition(new Vector2(0, 0.5), new Vector2(0, 0.5), new Vector2(20, -70), new Vector2(28, -63), true)

        this.instantiate(new LevelControllerGameObject())
    }
}