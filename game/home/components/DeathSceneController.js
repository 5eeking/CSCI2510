class DeathSceneController extends Component {
   start() {
           
   }
   update() {
        if (Input.keysDown.length != 0) {
            Globals.loadingNext = 1
            Globals.loadingText = "Loading Apartment"
            SceneManager.loadScene(Loading)
        }
   }
}