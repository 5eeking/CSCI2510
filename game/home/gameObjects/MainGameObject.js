class MainGameObject extends GameObject {
    constructor() {
        super("Main", [], "player")
        this.addComponent(new Polygon(), {fillStyle:"black", points:Assets.square})
        this.addComponent(new Stats(), {baseHealth: 150, attack: 20})

        this.addComponent(new Collider())
        this.addComponent(new RigidBody(), {gravity:1200})

        this.transform.scale = new Vector2(20, 20)
    }
}