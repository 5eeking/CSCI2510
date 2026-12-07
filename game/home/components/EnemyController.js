class EnemyController extends Component {
   start() {
    this.rigidBody = this.gameObject.getComponent(RigidBody)
   }
   update() {
    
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
}