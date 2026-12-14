class PromptController extends Component {
    update() {
        let questBoardPopupGameObject = GameObject.find("QuestBoardPopupGameObject")

        if (Input.keysUpThisFrame.includes("KeyE")) {
            if (!questBoardPopupGameObject && Globals.currentScene == 2 && this.gameObject.tags.includes("quest")) {
                instantiate(new QuestBoardPopupGameObject(), new Vector2(Engine.canvas.width/2, Engine.canvas.height/2))
                instantiate(new QuestPaperGameObject(), new Vector2(Engine.canvas.width/2 - 200, Engine.canvas.height/2 - 150))
                instantiate(new QuestPaperGameObject(), new Vector2(Engine.canvas.width/2, Engine.canvas.height/2 + 150))
                instantiate(new QuestPaperGameObject(), new Vector2(Engine.canvas.width/2 + 250, Engine.canvas.height/2 - 100))
            }

            if (Globals.currentScene == 1 && this.gameObject.tags.includes("door")) {
                // Globals.currentScene = 2
                // SceneManager.loadScene(Level01)
                // SceneManager.loadScene(GenericLevel, true)
                Globals.loadingNext = 2
                Globals.loadingText = "Loading Lobby"
                SceneManager.loadScene(Loading)
            } else if (Globals.currentScene == 2 && this.gameObject.tags.includes("door")) {
                // Globals.currentScene = 1
                // SceneManager.loadScene(ApartmentLevel)
                Globals.loadingNext = 1
                Globals.loadingText = "Loading Apartment"
                SceneManager.loadScene(Loading)
            }

            if (Globals.currentScene == 1 && this.gameObject.tags.includes("transport")) {
                // Globals.currentScene = 3
                // Globals.groundColor = "darkgray"
                // Globals.groundTextureColor = "gray"
                // SceneManager.loadScene(Level02)
                Globals.loadingNext = 3
                Globals.loadingText = "Loading Battlefield"
                SceneManager.loadScene(Loading)
            } else if (Globals.currentScene == 3 && this.gameObject.tags.includes("transport")) {
                // Globals.currentScene = 1
                // Globals.groundColor = "green"
                // Globals.groundTextureColor = "darkgreen"
                // SceneManager.loadScene(ApartmentLevel)
                Globals.loadingNext = 1
                Globals.loadingText = "Loading Apartment"
                SceneManager.loadScene(Loading)
            }
        }
    }
}