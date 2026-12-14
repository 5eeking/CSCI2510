class StartButtonGameObject extends RectGameObject {
   constructor() {
       super("StartButtonGameObject", [], "UI")
       this.addComponent(new Polygon(), {fillStyle: "black", points:Assets.button})
       //this.addComponent(new StartButtonController())
       //this.addComponent(new Collider(), {isTrigger: true})
       //this.Collider.points([new Vector2(-Engine.canvas.width/2 - 20, -Engine.canvas.height/2 - 20), new Vector2(-Engine.canvas.width/2 + 20, -Engine.canvas.height/2 - 20), new Vector2(-Engine.canvas.width/2 + 20, -Engine.canvas.height/2 + 20), new Vector2(-Engine.canvas.width/2 - 20, -Engine.canvas.height/2 + 20)])
       this.transform.scale = new Vector2(80, 40)
   }
}