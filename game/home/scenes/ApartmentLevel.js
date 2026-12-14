class ApartmentLevel extends Scene{
    constructor(){
        super("darkgray")
        // Ground
        this.instantiate(new ApartmentStructureGameObject, new Vector2(0, Engine.canvas.height/2))
        // Roof
        this.instantiate(new ApartmentStructureGameObject, new Vector2(0, -Engine.canvas.height))
        // Right Wall
        this.instantiate(new ApartmentStructureGameObject, new Vector2(Engine.canvas.width + 500, 0))
        // Left Wall
        this.instantiate(new ApartmentStructureGameObject, new Vector2(-Engine.canvas.width - 500, 0))

        // Door
        this.instantiate(new DoorGameObject(), new Vector2(-200, -109))

        // Transporter
        let transporter = this.instantiate(new TransporterGameObject(), new Vector2(200, -50))
        transporter.addComponent(new TransporterGameObjectController())

        let transporterInside = this.instantiate(new TransporterGameObject(), new Vector2(0, 0))
        transporterInside.transform.scale = new Vector2(0.5, 0.5)
        transporterInside.transform.setParent(transporter.transform)
        transporterInside.getComponent(Polygon).fillStyle = "black"
        
        let transporterBase = this.instantiate(new TransporterGameObject, new Vector2(200, -13))
        transporterBase.transform.scale = new Vector2(12, 7)
        transporterBase.getComponent(Polygon).fillStyle = "black"

        this.instantiate(new LevelControllerGameObject())
    }
}
