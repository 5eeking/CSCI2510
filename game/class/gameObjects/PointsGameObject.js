class PointsGameObject extends GameObject {
    constructor() {
        super("PointsGameObject", [], "UI")
        this.addComponent(new TextLabel(), {fillStyle: "#4c4c4c", text:"0 points", font: "20px Times"})
        this.addComponent(new PointsController())
    }
}