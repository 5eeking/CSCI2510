class ApartmentLevel extends Scene{
    constructor(){
        super()
        this.instantiate(new ApartmentStructureGameObject, new Vector2(0, window.innerHeight/2))
        this.instantiate(new ApartmentStructureGameObject, new Vector2(0, -window.innerHeight/2))
        this.instantiate(new ApartmentStructureGameObject, new Vector2(window.innerWidth/2, 0))
        this.instantiate(new ApartmentStructureGameObject, new Vector2(-window.innerWidth/2, 0))

        this.instantiate(new LevelControllerGameObject())
    }
}
