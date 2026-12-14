class HealthBarController extends Component {
   
    parent
    
    start() {
        this.baseWidth = this.transform.scale.clone().x
    }

   update() {
    let health = this.parent.getComponent(Stats).health
    let baseHealth = this.parent.getComponent(Stats).baseHealth

    if (health <= 0) {
        this.gameObject.destroy()
    }

    this.transform.scale = new Vector2((health / baseHealth) * this.baseWidth, this.transform.scale.y)
    this.transform.position = this.parent.transform.position.clone().minus(new Vector2(0, 35))
   }
}