class StartButtonTextGameObject extends RectGameObject {
    constructor() {
        super("StartbuttonTextGameObject", [], "UI")
        this.addComponent(new TextLabel(), {fillStyle: "white", text: "START", textAlign: "center"})
        //this.transform.scale = new Vector2(2, 2)
    }
}