class DoorGameObject extends GameObject{
    constructor(){
        super("DoorGameObject", [], "foreground")
        this.addComponent(new Polygon(), {fillStyle: 'black', points: Assets.square})
        this.addComponent(new Collider(), {isTrigger: true})
        //this.addComponent(new RigidBody())
        this.addComponent(new DoorGameObjectController())
        this.transform.scale = new Vector2(50, 100)
    }
}
