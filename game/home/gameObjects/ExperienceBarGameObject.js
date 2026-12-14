class ExperienceBarGameObject extends RectGameObject {
   constructor() {
       super("ExperienceBarGameObject", [], "UI")
       this.addComponent(new Polygon(), {fillStyle: "white", points:Assets.square})
       this.addComponent(new ExperienceBarController())
   }
}