class TransporterGameObjectController extends Component{
    update(){
        let mainGameObject = GameObject.find("Main")
        if (mainGameObject) {
            let mainPosition = mainGameObject.transform.position
            if (!(mainPosition.x < this.transform.position.x + 50 && mainPosition.x > this.transform.position.x - 50)) {
                // Destroys the prompt and/or quest board popup if they exist when the player moves away from the quest board.
                let promptGameObject = GameObject.findGameObjectsWithTag("transport")[0]
                if (promptGameObject) {
                    promptGameObject.destroy()
                }
            }
        }
    }

    onTriggerStay(other) {
        if (other.name == "Main" && !GameObject.findGameObjectsWithTag("transport")[0]) {
            let prompt = instantiate(new PromptGameObject(), new Vector2(window.innerWidth/2 - 55, window.innerHeight/2 - 40))
            prompt.tags.push("transport")
        }
    }
}
