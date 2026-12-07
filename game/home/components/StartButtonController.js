class StartButtonController extends Component {

    extend = false
    startGame = false
    speed = 20

    fixedUpdate() {
        let highlight = GameObject.findGameObjectsWithTag("highlight")[0]
        if (!this.start) {
            if (this.extend && this.transform.offsetLowerRight.x < 440) {
                this.transform.offsetLowerRight.x += 4
                highlight.transform.offsetLowerRight.x += 4
            } else if (!this.extend && this.transform.offsetLowerRight.x > 400){
                this.transform.offsetLowerRight.x -= 4
                highlight.transform.offsetLowerRight.x -= 4
            }
        }

        if (this.startGame) {
            let buttonText = GameObject.find("StartbuttonTextGameObject")
            this.transform.offsetLowerRight.x += this.speed
            highlight.transform.offsetLowerRight.x += this.speed
            if (this.transform.offsetLowerRight.x < 100 && buttonText.transform.offsetUpperLeft.x > 30 && buttonText ) {
                buttonText.transform.offsetLowerRight.x += this.speed
                buttonText.transform.offsetUpperLeft.x += this.speed
            }
            this.speed -= 2

            if (this.transform.offsetLowerRight.x < 0) {
                Globals.currentScene = 1
                SceneManager.loadScene(ApartmentLevel)
                SceneManager.loadScene(GenericLevel, true)
            }
        }
    }

   onMouseOver() {
        if (Input.mouseButtonsDownThisFrame.includes(0)) {
            this.startGame = true
            // Globals.currentScene = 1
            // SceneManager.loadScene(ApartmentLevel)
            // SceneManager.loadScene(GenericLevel, true)
            // Globals.loadingNext = 1
            // SceneManager.loadScene(Loading)
        }
   }

   onMouseEnter() {
        this.extend = true
   }

   onMouseLeave() {
        this.extend = false
   }
}