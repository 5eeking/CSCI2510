class StartLevel extends Scene {
    constructor() {
        super()
        
        this.instantiate(new StartBackgroundGameObject())

        const startButton = this.instantiate(new StartButtonGameObject(), new Vector2(0, 0), 0, 1)
        startButton.transform.anchorMin = new Vector2(0.5, 0.5)
        startButton.transform.anchorMax = new Vector2(0.5, 0.5)
        startButton.transform.offsetUpperLeft = new Vector2(-100, -50)
        startButton.transform.offsetLowerRight = new Vector2(100, 50)
        startButton.transform.z = 1

        const startButtonText = this.instantiate(new StartButtonTextGameObject())
        startButtonText.transform.anchorMin = new Vector2(0.5, 0.5)
        startButtonText.transform.anchorMax = new Vector2(0.5, 0.5)
        startButtonText.transform.offsetUpperLeft = new Vector2(-2, 4)
        startButtonText.transform.offsetLowerRight = new Vector2(2, 8)

        const gameName = this.instantiate(new GameNameTextGameObject(), new Vector2(window.innerWidth/2 - 55, window.innerHeight/2 - 100))
        gameName.transform.anchorMin = new Vector2(0.5, 0.5)
        gameName.transform.anchorMax = new Vector2(0.5, 0.5)
        gameName.transform.offsetUpperLeft = new Vector2(-4, -120)
        gameName.transform.offsetLowerRight = new Vector2(4, -113)

        this.instantiate(new LevelControllerGameObject())
    }
}