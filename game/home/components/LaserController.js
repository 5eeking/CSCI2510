class LaserController extends Component {

    dir

    fixedUpdate() {
        // Moves the laser across the screen.
        this.transform.position.x += Time.deltaTime * 800 * this.dir
    }

    update() {
        // Changes the direction of the laser travel dependant on the way the laser is facing.
        this.dir = 0
        if (this.transform.rotation == Math.PI/2) {
            this.dir = 1
        } else {
            this.dir = -1
        }

        // Destroys the laser if it goes off screen dependant on the camera position.
        if (Mathf.leavesCameraSpace(this.transform.position)) {
            this.gameObject.destroy()
        }
    }

    onTriggerStay(other) {
        if (other.name == "EnemyGameObject") {
            other.getComponent(Stats).changeHealth(GameObject.find("Main").getComponent(Stats).attack/3)
            this.gameObject.destroy()
        }
    }
}