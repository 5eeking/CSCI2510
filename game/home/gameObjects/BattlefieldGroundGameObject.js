class BattlefieldGroundGameObject extends GameObject {
    constructor() {
        super("BattlefieldGroundGameObject", [], "foreground")

        this.addComponent(new Polygon(), {fillStyle: Globals.groundColor, points: Assets.square})
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(221, 360)
    }
}