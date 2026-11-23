class StartButtonController extends Component {

    extend = false

    fixedUpdate() {
        if (this.extend && this.transform.offsetUpperLeft.x > -120) {
            this.transform.offsetUpperLeft.x -= 2
            this.transform.offsetLowerRight.x += 2
        } else if (!this.extend && this.transform.offsetUpperLeft.x < -100){
            this.transform.offsetUpperLeft.x += 2
            this.transform.offsetLowerRight.x -= 2
        }
    }

   onMouseOver() {
        if (Input.mouseButtonsDownThisFrame.includes(0)) { // Make this the Input.mouseButtonsDown.includes("Button")
            Globals.currentScene = 2
            SceneManager.loadScene(ApartmentLevel)
            SceneManager.loadScene(GenericLevel, true)
        }
   }

   onMouseEnter() {
        this.extend = true
        console.log("enter")
   }

   onMouseLeave() {
        this.extend = false
        console.log("leave")
   }
}