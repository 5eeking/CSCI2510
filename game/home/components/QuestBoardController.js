class QuestBoardController extends Component {

    questBoardPopupGameObject

    update() {
        //Globals.quests.printQueue()
        // Creates an interact prompt when the player is in front of the quest board.
        let mainGameObject = GameObject.find("Main")
        if (mainGameObject) {

            let mainPosition = mainGameObject.transform.position
            this.questBoardPopupGameObject = GameObject.find("QuestBoardPopupGameObject")
            let promptGameObject = GameObject.findGameObjectsWithTag("quest")[0]

            if (!(Mathf.withinObjectWidth(mainPosition, this.transform.position, 100))) {

                // Destroys the prompt and/or quest board popup if they exist when the player moves away from the quest board.
                if (promptGameObject) {
                    promptGameObject.destroy()
                }
                if (this.questBoardPopupGameObject) {
                    // let questPaperGameObjects = GameObject.findGameObjectsWithTag("QuestPaper")
                    // for (const gameObject of questPaperGameObjects) {
                    //     gameObject.destroy()
                    // }
                    this.questBoardPopupGameObject.destroy()
                }

            }

            if (this.questBoardPopupGameObject && promptGameObject) {
                promptGameObject.destroy()
            }
        }
    }

    onTriggerStay(other) {
        if (other.name == "Main" && !GameObject.findGameObjectsWithTag("quest")[0] && !this.questBoardPopupGameObject) {
            let promptGameObject = instantiate(new PromptGameObject(), new Vector2(Engine.canvas.width/2 - 55, Engine.canvas.height/2 - 40))
            promptGameObject.tags.push("quest")
        }
    }
}