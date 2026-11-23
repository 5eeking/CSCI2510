class GameNameTextGameObject extends RectGameObject {
    constructor() {
        super("GameNameTextGameObject", [], "UI")
        this.addComponent(new TextLabel(), {fillStyle: "white", text:"HOME", textAlign: "center"})
        this.transform.scale = new Vector2(4, 4)
    }
}