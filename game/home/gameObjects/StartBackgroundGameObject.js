class StartBackgroundGameObject extends RectGameObject{
    constructor(){
        super("StartBackgroundGameObject", [], "background")
        this.addComponent(new Polygon(), {fillStyle: 'blue', points: Assets.square})
        this.addComponent(new Collider(), {isTrigger: true})
        //this.addComponent(new RigidBody())
        //this.addComponent(new StartBackgroundGameObjectController)
        this.transform.scale = new Vector2(500, 500)
    }
}
