class Loading extends Scene {
    constructor() {
        super("black")

        const loadingText = this.instantiate(new LoadingTextGameObject())
        loadingText.transform.setPosition(new Vector2(0.5, 0.5), new Vector2(0.5, 0.5), new Vector2(-3, -3), new Vector2(3, 3))

        const loadingSymbol = this.instantiate(new LoadingSymbolGameObject())
        loadingSymbol.transform.setPosition(new Vector2(0.5, 0.5), new Vector2(0.5, 0.5), new Vector2(-25, 50), new Vector2(25, 100))
    }
}