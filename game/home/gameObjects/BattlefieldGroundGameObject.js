class BattlefieldGroundGameObject extends GameObject {
    constructor() {
        super("BattlefieldGroundGameObject", ["battleGround"], "foreground")

        this.addComponent(new Polygon(), {fillStyle: Globals.groundColor, points: Assets.square})
        this.addComponent(new Collider())
        this.addComponent(new GroundVariation())
        this.transform.scale = new Vector2(221, 360)
    }
}