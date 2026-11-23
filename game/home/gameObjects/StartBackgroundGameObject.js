class StartBackgroundGameObject extends GameObject{
    constructor(){
        super("StartBackgroundGameObject", [], "background")
        this.addComponent(new Polygon(), {fillStyle: 'blue', points: Assets.square})
        this.addComponent(new Collider(), {isTrigger: true})
        //this.addComponent(new RigidBody())
        //this.addComponent(new StartBackgroundGameObjectController)
        this.transform.scale = new Vector2(2000,2000)
    }
}
