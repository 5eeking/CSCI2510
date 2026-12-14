class HealthBarGameObject extends GameObject {
   constructor() {
       super("HealthBarGameObject", [], "foreground")
       this.addComponent(new Polygon(), {fillStyle: "red", points:Assets.square})
       this.transform.scale = new Vector2(50, 3)
   }
}