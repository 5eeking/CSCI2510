class LoadingTextGameObject extends RectGameObject {
   constructor() {
       super("LoadingTextGameObject", [], "UI")
       //this.addComponent(new Polygon(), {fillStyle: "red", points:Assets.triangle})
       this.addComponent(new TextLabel(), {fillStyle: "white", text:Globals.loadingText, textAlign: "center"})
       this.addComponent(new LoadingTextController())
       //this.transform.scale = new Vector2(1, 1)
   }
}