class ClosingScene extends Scene{
    constructor(){
        super("red")
        const closingText = new RectGameObject("Closing Text", [], "UI")
        closingText.addComponent(new TextLabel(), {text: "Die",
            textAlign: "center",
            textBaseline: "middle",
            font: "50px sans"})
        closingText.transform.anchorMin = new Vector2(0.5, 0.25)
        closingText.transform.anchorMax = new Vector2(0.5, 0.25)
        closingText.transform.offsetLowerRight = new Vector2(1, 1)
        closingText.transform.useLetterBoxing = true
        this.instantiate(closingText)
        
        const closingSceneControllerGameObject = new GameObject("Closing Scene Controller", [], "UI")
        closingSceneControllerGameObject.addComponent(new ClosingSceneController())
        this.instantiate(closingSceneControllerGameObject)
    }
}
