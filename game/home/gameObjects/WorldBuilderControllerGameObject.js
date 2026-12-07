class WorldBuilderControllerGameObject extends GameObject {
    constructor(){
        super("WorldBuilder")
        this.addComponent(new WorldBuilderController())
    }
}