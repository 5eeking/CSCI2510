class LaserGameObject extends GameObject {
    constructor() {
        super("Laser", [], "projectiles")
        this.addComponent(new LaserController())
        this.addComponent(new Polygon(), {fillStyle:"red", points:Assets.triangle})
        this.addComponent(new Collider(), {isTrigger: true})
        this.addComponent(new RigidBody())
        this.transform.scale = new Vector2(5, 7.5)
    }
}