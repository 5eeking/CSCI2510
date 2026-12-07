class Level02 extends Scene {
    constructor() {
        super("darkred")
        // this.instantiate(new GroundGameObject(), new Vector2(0, window.innerHeight/2))
        // for (let i = -2000; i < 2000; i += 200) {
        //     this.instantiate(new GroundTextureGameObject(), new Vector2(i, window.innerHeight/2))
        // }

        // this.instantiate(new QuestBoardGameObject(), new Vector2(0, -100))

        this.instantiate(new WorldBuilderControllerGameObject())

        // Transporter
        let transporter = this.instantiate(new TransporterGameObject(), new Vector2(0, -50))
        transporter.addComponent(new TransporterGameObjectController())
        transporter.getComponent(Polygon).fillStyle = "red"

        let transporterInside = this.instantiate(new TransporterGameObject(), new Vector2(0, 0))
        transporterInside.transform.scale = new Vector2(0.5, 0.5)
        transporterInside.transform.setParent(transporter.transform)
        transporterInside.getComponent(Polygon).fillStyle = "black"
        
        let transporterBase = this.instantiate(new TransporterGameObject, new Vector2(0, -13))
        transporterBase.transform.scale = new Vector2(12, 7)
        transporterBase.getComponent(Polygon).fillStyle = "black"
        
        this.instantiate(new LevelControllerGameObject())
    }
}