class GenericLevel extends Scene {
    constructor() {
        super()
        let mainGameObject = this.instantiate(new MainGameObject(), new Vector2(0, -30))
        mainGameObject.addComponent(new UpdateComponent())
        let playerInside = this.instantiate(new MainInsideGameObject(), new Vector2(0, 0))
        playerInside.transform.setParent(mainGameObject.transform)

        let dashBar = this.instantiate(new DashGameObject())
        dashBar.transform.setPosition(new Vector2(1, 1), new Vector2(1, 1), new Vector2(-110, -20), new Vector2(-10, -25), true)
        // dashBar.transform.anchorMin = new Vector2(1, 1)
        // dashBar.transform.anchorMax = new Vector2(1, 1)
        // dashBar.transform.offsetUpperLeft = new Vector2(-110, -20)
        // dashBar.transform.offsetLowerRight = new Vector2(-10, -25)
        // dashBar.transform.useLetterBoxing = true

        let dashText = this.instantiate(new DashTextGameObject())
        dashText.transform.setPosition(new Vector2(1, 1), new Vector2(1, 1), new Vector2(-6, -34), new Vector2(-3, -30), true)
        // dashText.transform.anchorMin = new Vector2(1, 1)
        // dashText.transform.anchorMax = new Vector2(1, 1)
        // dashText.transform.offsetUpperLeft = new Vector2(-6, -34)
        // dashText.transform.offsetLowerRight = new Vector2(-3, -30)
        // dashText.transform.useLetterBoxing = true
        //this.instantiate(new TestTextGameObject(), new Vector2(window.innerWidth/2 , 400))
    }
}