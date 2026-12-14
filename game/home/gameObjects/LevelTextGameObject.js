class LevelTextGameObject extends RectGameObject {
   constructor() {
       super("LevelTextGameObject", [], "UI")
       this.addComponent(new TextLabel(), {fillStyle: "white", text: "Level - 0", textAlign: "center"})
       this.addComponent(new LevelTextController())
       //this.transform.scale = new Vector2(1, 1)
   }
}