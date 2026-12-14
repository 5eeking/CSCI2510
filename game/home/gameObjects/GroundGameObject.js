class GroundGameObject extends GameObject {
    constructor() {
        super("GroundGameObject", [], "foreground")

        this.addComponent(new Polygon(), {fillStyle: Globals.groundColor, points: Assets.square})
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(1300, 360)

        // let count = 0
        // for (let i = -6000 - Engine.canvas.width; i < 6000 + Engine.canvas.width/2; i += 100) {
        //     count += 1
        //     if (Globals.groundColor == "green") {
        //         Globals.groundColor = "darkgreen"
        //     } else if (Globals.groundColor == "darkgreen") {
        //         Globals.groundColor = "green"
        //     } else if (Globals.groundColor == "red") {
        //         Globals.groundColor = "darkred"
        //     } else if (Globals.groundColor == "darkred") {
        //         Globals.groundColor = "red"
        //     }
        //     this.addComponent(new Polygon(), {fillStyle: Globals.groundColor, points:[
        //         new Vector2(i + 768, 0),
        //         new Vector2(i + 868, 0),
        //         new Vector2(i + 868, Engine.canvas.height/2),
        //         new Vector2(i + 768, Engine.canvas.height/2)
        //     ]})
        // }
    }
}