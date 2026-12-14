class Engine {
    static canvas

    static ctx

    static layers = ["default", "UI"]
    static collisionLayers = []

    static aspectRatio

    static cameraWidthInWorldSpace

    static letterBoxingWidth = 0
    static letterBoxingHeight = 0

    static lastTimeStep

    static start(nextScene, settings) {
        Engine.canvas = document.querySelector("#canv")
        Engine.ctx = Engine.canvas.getContext("2d")

        addEventListener("keydown", Input.keyDown)
        addEventListener("keyup", Input.keyUp)

        addEventListener("mousedown", Input.mouseDown)
        addEventListener("mouseup", Input.mouseUp)

        addEventListener("mousemove", Input.mouseMove)

        addEventListener("contextmenu", e=>e.preventDefault())

        // addEventListener("keydown", function(key) {
        //     if (key.keyCode == 123) {
        //         key.preventDefault()
        //     }
        // })

        SceneManager.nextScene = nextScene

        if (settings) {
            Engine.layers = settings.layers
            Engine.aspectRatio = settings.aspectRatio
            Engine.cameraWidthInWorldSpace = settings.cameraWidthInWorldSpace
            if (settings.collisionLayers) {
                Engine.collisionLayers = settings.collisionLayers
            }
        }

        requestAnimationFrame(Engine.gameLoop)
    }

    static gameLoop(timestamp){
        if (!Engine.lastTimeStep) {
            Engine.lastTimeStep = timestamp
        } else {
            const diffInMilliseconds = timestamp - Engine.lastTimeStep
            const diffInSeconds = diffInMilliseconds / 1000
            Time.deltaTime = Math.min(diffInSeconds, 1/60)
            Engine.lastTimeStep = timestamp
        }

        SceneManager.update()

        Engine.update()
        Engine.draw()

        Time.update()
        Input.update()

        requestAnimationFrame(Engine.gameLoop)
    }

    static update() {
       // update()
       SceneManager.currentScene.start()
       SceneManager.currentScene.update()
    }

    static draw() {
        // Expand the size of the canvas.
        Engine.canvas.width = window.innerWidth
        Engine.canvas.height = window.innerHeight

        //draw(Engine.ctx)
        SceneManager.currentScene.draw(Engine.ctx)
    }
}