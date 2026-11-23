class ApartmentStructureGameObject extends GameObject{
    constructor(){
        super("ApartmentStructureGameObject", [], "foreground")
        this.addComponent(new Polygon(), {fillStyle: "dimgray", points: Assets.square})
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(1300, 360)
    }
}
