class Scene {
    gameObjects = []
    hovered = undefined

    constructor(backgroundColor) {
        let cameraGameObject = new GameObject("MainCamera", ["MainCamera"])
        cameraGameObject.addComponent(new Camera())
        // cameraGameObject.addComponent(new Polygon(), {points: [new Vector2(-Engine.canvas.width/2, -Engine.canvas.height/2), new Vector2(Engine.canvas.width/2, -Engine.canvas.height/2), new Vector2(Engine.canvas.width/2, Engine.canvas.height/2), new Vector2(-Engine.canvas.width/2, Engine.canvas.height/2)], alpha:0})
        // cameraGameObject.addComponent(new Collider(), {isTrigger:true})
        this.instantiate(cameraGameObject)
        if (backgroundColor) {
            cameraGameObject.getComponent(Camera).backgroundColor = backgroundColor
        }
    }

    instantiate(gameObject, position = new Vector2(0, 0), rotation = 0, z = 0) {
        this.gameObjects.push(gameObject)
        gameObject.transform.position = position
        gameObject.transform.rotation = rotation
        return gameObject;
    }

    start() {
        for (const gameObject of this.gameObjects) {
            gameObject.start()
        }
    }

    update() {

        for (const gameObject of this.gameObjects) {
            gameObject.broadcastMessage("fixedUpdate")
        }

        //Collision
        const collidable = GameObject.findGameObjectsByType(Collider)

        // Handle Mouse Collision
        if (Input.mousePosition) {
            let matrix = new DOMMatrix()
            matrix.translateSelf(Engine.canvas.width / 2, Engine.canvas.height / 2)
            if (Engine.cameraWidthInWorldSpace) {
                const scalar = Engine.cameraWidthInWorldSpace / (Engine.canvas.width - Engine.letterBoxingWidth)
                matrix.scaleSelf(1 / scalar, 1 / scalar)
            }
            matrix.multiplySelf(Camera.main.transform.getWorldMatrix().inverse())

            let worldPositionDOMPoint = matrix.inverse().transformPoint(Input.mousePosition)
            let worldPosition = new Vector2(worldPositionDOMPoint.x, worldPositionDOMPoint.y)

            let topUI = undefined
            let topWorld = undefined
            let topObject = undefined

            for (const gameObject of collidable/*.filter(c=>c.layer!="UI")*/) {
                if (!Collisions.isCollisionPointPolygon(gameObject.layer == "UI" ? Input.mousePosition : worldPosition, gameObject)) {
                    continue
                }
                if (gameObject.layer == "UI") {
                    if (!topUI || gameObject.transform.z >= topUI.transform.z) {
                        topUI = gameObject
                    }
                } else {
                    if (!topWorld || gameObject.transform.z >= topWorld.transform.z) {
                        topWorld = gameObject
                    }
                }
                    // gameObject.broadcastMessage("onMouseOver", [])

                    // if (this.hovered) {
                    //     if (gameObject != this.hovered && gameObject.transform.z > this.hovered.transform.z) {
                    //         this.hovered.broadcastMessage("onMouseLeave", [])

                    //         gameObject.broadcastMessage("onMouseEnter", [])

                    //         this.hovered = gameObject
                    //     }
                    // } else if (gameObject) {
                    //     gameObject.broadcastMessage("onMouseEnter", [])

                    //     this.hovered = gameObject
                    // }
            }

            if (topUI) {
                topObject = topUI
            } else if (topWorld) {
                topObject = topWorld
            }
            if (topObject) {
                if (this.hovered) {
                    if (this.hovered.markForDestroy) {
                        this.hovered = undefined
                    }

                    if (topObject != this.hovered) {
                        if (this.hovered) {
                            this.hovered.broadcastMessage("onMouseLeave", [])
                        }
                        topObject.broadcastMessage("onMouseEnter", [])
                    }

                    this.hovered = topObject
                    topObject.broadcastMessage("onMouseOver", [])
                } else {
                    topObject.broadcastMessage("onMouseEnter", [])
                    this.hovered = topObject
                    topObject.broadcastMessage("onMouseOver", [])
                }
            }
            
            // for (const gameObject of collidable.filter(c=>c.layer=="UI")) {
            //     if (Collisions.isCollisionPointPolygon(Input.mousePosition, gameObject)) {
            //         gameObject.broadcastMessage("onMouseOver", [])
            //     }
            // }
        }

        // Handle Polygon Collisions
        const physicalCollisions = []
        for (let i = 0; i < collidable.length; i++) {
            for (let j = i + 1; j < collidable.length; j++) {
                const one = collidable[i]
                const two = collidable[j]

                // Continue if they are not in my collision layers list
                if (Engine.collisionLayers.length > 0 && !Engine.collisionLayers.some(pair=>(pair[0] == one.layer && pair[1] == two.layer) || (pair[0] == two.layer && pair[1] == one.layer)))
                    continue
                if (!one.getComponent(RigidBody) && !two.getComponent(RigidBody))
                    continue

                const minimumTransformVector = Collisions.isCollisionPolygonPolygon(collidable[i], collidable[j])
                if (minimumTransformVector) {

                    if (!one.getComponent(Collider).isTrigger && !two.getComponent(Collider).isTrigger) {
                        collidable[i].broadcastMessage("onCollisionStay", [collidable[j], minimumTransformVector])
                        collidable[j].broadcastMessage("onCollisionStay", [collidable[i], minimumTransformVector.scaled(-1)])
                        physicalCollisions.push({ one: collidable[i], two: collidable[j], minimumTransformVector })
                    } else {
                        collidable[i].broadcastMessage("onTriggerStay", [collidable[j], minimumTransformVector])
                        collidable[j].broadcastMessage("onTriggerStay", [collidable[i], minimumTransformVector.scaled(-1)])
                    }
                }
            }
        }

        // Handle Physics
        for (const physicalCollision of physicalCollisions) {
            if (physicalCollision.one.getComponent(RigidBody)) {
                physicalCollision.one.transform.position.plusEquals(physicalCollision.minimumTransformVector)
            }

            if (physicalCollision.two.getComponent(RigidBody)) {
                physicalCollision.two.transform.position.plusEquals(physicalCollision.minimumTransformVector.scaled(-1))
            }
        }

        for (const gameObject of this.gameObjects) {
            gameObject.update()
        }

        let temp = []
        for (const gameObject of this.gameObjects) {
            if (!gameObject.markForDestroy) {
                temp.push(gameObject)
            }
            this.gameObjects = temp
        }
    }

    draw(ctx) {

        ctx.fillStyle = Camera.main.backgroundColor
        ctx.fillRect(0, 0, Engine.canvas.width, Engine.canvas.height)

        Engine.letterBoxingWidth = 0
        Engine.letterBoxingHeight = 0
        if (Engine.aspectRatio) {
            const currentAspectRatio = Engine.canvas.width / Engine.canvas.height
            if (Engine.aspectRatio > currentAspectRatio) {
                const maxHeight = Engine.canvas.width / Engine.aspectRatio
                Engine.letterBoxingHeight = Engine.canvas.height - maxHeight
            } else {
                const maxWidth = Engine.aspectRatio * Engine.canvas.height
                Engine.letterBoxingWidth = Engine.canvas.width - maxWidth
            }
        }

        // Start camera code
        ctx.save()
        ctx.translate(Engine.canvas.width / 2, Engine.canvas.height / 2)

        if (Engine.cameraWidthInWorldSpace) {
            const scalar = Engine.cameraWidthInWorldSpace / (Engine.canvas.width - Engine.letterBoxingWidth)
            ctx.scale(1 / scalar, 1 / scalar)
        }

        ctx.setTransform(ctx.getTransform().multiply(Camera.main.transform.getWorldMatrix().inverse()))

        for (const layer of Engine.layers.filter(l => l != "UI")) {
            for (const gameObject of this.gameObjects.filter(go => go.layer == layer)) {
                // if (!Collisions.isCollisionPolygonPolygon(gameObject, Camera.main)){
                    gameObject.draw(ctx)
                //}
            }
        }

        ctx.restore()
        // Stop camera code

        // Draw letter boxing
        ctx.fillStyle = "black"
        ctx.fillRect(0, 0, Engine.canvas.width, Engine.letterBoxingHeight/2)
        ctx.fillRect(0, Engine.canvas.height - Engine.letterBoxingHeight/2, Engine.canvas.width, Engine.letterBoxingHeight/2)

        ctx.fillRect(0, 0, Engine.letterBoxingWidth/2, Engine.canvas.height)
        ctx.fillRect(Engine.canvas.width - Engine.letterBoxingWidth/2, 0, Engine.letterBoxingWidth/2, Engine.canvas.height)

        // UI layer
        ctx.translate(0, Engine.letterBoxingHeight/2)
        for (const gameObject of this.gameObjects.filter(go => go.layer == "UI")) {
            gameObject.draw(ctx)
        }
    }
}

function instantiate(gameObject, position = new Vector2(0, 0), rotation = 0) {
    return SceneManager.currentScene.instantiate(gameObject, position, rotation)
}