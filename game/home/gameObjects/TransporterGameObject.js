class TransporterGameObject extends GameObject {
    constructor(){
        super("TransporterGameObject", [], "foreground")
        this.addComponent(new Polygon(), {fillStyle: 'lightblue', points: Assets.octogon})
        this.addComponent(new Collider(), {isTrigger: true})
        //this.addComponent(new RigidBody())
        this.transform.scale = new Vector2(30, 30)
    }
}
