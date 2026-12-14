class Death extends Scene {
    constructor() {
        super("black")

        const deathText = new RectGameObject("DeathText", [], "UI")
        deathText.addComponent(new DeathSceneController())
        deathText.addComponent(new TextLabel(), {fillStyle: "white", text: "Dead", textAlign: "center"})
        deathText.transform.setPosition(new Vector2(0.5, 0.45), new Vector2(0.5, 0.45), new Vector2(-4, -4), new Vector2(4, 4), true)
        this.instantiate(deathText)

        const continueText = new RectGameObject("ContinueText", [], "UI")
        continueText.addComponent(new TextLabel(), {fillStyle: "white", text: "Press any button to continue", textAlign: "center"})
        continueText.transform.setPosition(new Vector2(0.5, 0.52), new Vector2(0.5, 0.52), new Vector2(-4, -4), new Vector2(4, 4), true)
        this.instantiate(continueText)
    }
}