class LoadingTextController extends Component {
   start() {
    this.startTime = Time.time
   }
   update() {

    if (Time.time > this.startTime + 1) {
        switch (Globals.currentScene) {
            case 0:
                Globals.currentScene = Globals.loadingNext
                SceneManager.loadScene(ApartmentLevel)
                SceneManager.loadScene(GenericLevel, true)
                console.log(0)
                break
            case 1:
                console.log(1)
                if (Globals.loadingNext == 2) {
                    Globals.currentScene = Globals.loadingNext
                    SceneManager.loadScene(Level01)
                    SceneManager.loadScene(GenericLevel, true)
                }

                if (Globals.loadingNext == 3) {
                    Globals.currentScene = Globals.loadingNext
                    Globals.groundColor = "darkgray"
                    Globals.groundTextureColor = "gray"
                    SceneManager.loadScene(Level02)
                }
                break
            case 2:
                console.log(2)
                Globals.currentScene = Globals.loadingNext
                SceneManager.loadScene(ApartmentLevel)
                break
            case 3:
                console.log(3)
                if (Globals.currentScene == 3) {
                    Globals.currentScene = Globals.loadingNext
                    Globals.groundColor = "green"
                    Globals.groundTextureColor = "darkgreen"
                    SceneManager.loadScene(ApartmentLevel)
                }
                break
        }
    }
   }
}