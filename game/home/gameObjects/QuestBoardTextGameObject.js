class QuestBoardTextGameObject extends GameObject {
   constructor() {
       super("QuestBoardTextGameObject", [], "foreground")
       this.addComponent(new TextLabel(), {fillStyle: "white", text:"Quests", textAlign: "center"})
       // this.addComponent(new QuestBoardTextController())
       this.transform.scale = new Vector2(2, 2)
   }
}