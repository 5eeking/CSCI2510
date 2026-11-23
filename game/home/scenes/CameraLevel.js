class CameraLevel extends Scene{
    constructor(){
        super()
        switch(Globals.currentScene) {
            case 1:
                Camera.main.backgroundColor = "blue"
                return
            case 2:
                Camera.main.backgroundColor = "darkgray"
                return
            case 3:
                Camera.main.backgroundColor = "skyblue"
                return
        }
    }
}
