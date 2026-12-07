class LoadingSymbolGameObject extends RectGameObject {
   constructor() {
       super("LoadingSymbolGameObject", [], "UI")
       this.addComponent(new Polygon(), {fillStyle: "pink", points:Assets.square})
       this.addComponent(new LoadingSymbolController())
       //this.transform.scale = new Vector2(1, 1)
   }
}