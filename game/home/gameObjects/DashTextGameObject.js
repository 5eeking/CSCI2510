class DashTextGameObject extends RectGameObject {
    constructor() {
        super("DashTextLabel", [], "UI")
        this.addComponent(new TextLabel(), {fillStyle: "white", text:"Dash - LeftShift", textAlign: "right"})
        //this.transform.scale = new Vector2(2, 2)
    }
}