class EnemyController extends Component {
   start() {
    this.rigidBody = this.gameObject.getComponent(RigidBody)
    this.isGrounded = false
   }

   fixedUpdate() {

    if (this.transform.position.x + this.rigidBody.velocity.x * Time.deltaTime > 220 + Globals.worldSize/2 * 440) {
        this.rigidBody.velocity.x = 0
    }

    if (this.transform.position.x - this.rigidBody.velocity.x * Time.deltaTime < -(220 + Globals.worldSize/2 * 440)) {
        this.rigidBody.velocity.x = 0
    }

    this.isGrounded = false
   }

   update() {

    if (this.gameObject.getComponent(Stats).health <= 0) {
        this.gameObject.destroy()
        Globals.playerXP += 50
    }

    let mainPositionX = GameObject.find("Main").transform.position.x
    let direction

    if (mainPositionX > this.transform.position.x) {
        direction = 1
    } else {
        direction = -1
    }
   }

   onCollisionStay(other, minimumTransformVector) {

        if (minimumTransformVector.y < 0 && this.rigidBody.velocity.y > 0) {
            this.rigidBody.velocity.y = 0
            this.isGrounded = true
        }
        if (minimumTransformVector.y > 0 && this.rigidBody.velocity.y < 0) {
            this.rigidBody.velocity.y = 0
        }
    }

    jumpCheck(direction) {
        let groundGameObjects = GameObject.findGameObjectsWithTag("battleGround")

        if (this.isGrounded) {
            for (const gameObject of groundGameObjects) {
                if (Collisions.isCollisionPointPolygon(new Vector2(this.transform.position.x + (50 * direction), this.transform.position.y + 10), gameObject)) {
                    this.rigidBody.velocity.y = -400
                }
            }
        }
    }
}