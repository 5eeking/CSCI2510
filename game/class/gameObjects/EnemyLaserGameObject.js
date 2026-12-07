class EnemyLaserGameObject extends GameObject {
    constructor() {
        super("Laser", [], "lasers")
        this.addComponent(new EnemyLaserController())
        this.addComponent(new Polygon(), {fillStyle:"red", points:Assets.triangle})
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(.5, .75)
    }
}