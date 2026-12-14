class BetterLaserController extends Component {
   
   fire = false
   velocity
   radians = 0
   speed = 600
   gameObjectParent

   fixedUpdate() {
      if (this.fire) {
         this.transform.position.x += Time.deltaTime * this.velocity.x
         this.transform.position.y += Time.deltaTime * this.velocity.y
      }
   }

   update() {
      if (this.fire) {
         if (!this.velocity) {
            this.velocity = Mathf.getAngularVelocity(this.speed, this.radians)
         }

         // Destroys the laser if it goes off screen dependant on the camera position.
         if (Mathf.leavesCameraSpace(this.transform.position)) {
               this.gameObject.destroy()
         }

      } else {
         let primaryPosition = this.gameObjectParent instanceof MainGameObject ? new Vector2(this.gameObjectParent.transform.position.clone().x - Camera.main.transform.position.clone().x + Engine.canvas.width / 2, this.gameObjectParent.transform.position.clone().y - Camera.main.transform.position.clone().y + Engine.canvas.height / 2) : this.gameObjectParent.transform.position.clone()
         let secondaryPosition = this.gameObjectParent instanceof MainGameObject ? Input.mousePosition : GameObject.find("Main").transform.position.clone()
         this.radians = Mathf.getAngleBetweenTwoPoints(secondaryPosition, primaryPosition)
         this.transform.position = Mathf.getAngularPosition(this.gameObjectParent.transform.position, this.radians)
         this.transform.rotation = this.radians + Math.PI/2
      }
   }

   fireLaser() {
      this.fire = true
   }

   onTriggerStay(other) {
      //console.log("working")
      if (this.fire) {
         if (["GroundGameObject", "ApartmentStructureGameObject", "BattlefieldGroundGameObject"].some(sub => other.name == sub)) {
            this.gameObject.destroy()
         }

         if (other.name == "Main" && this.gameObjectParent instanceof EnemyGameObject) {
            other.getComponent(Stats).changeHealth(this.gameObjectParent.getComponent(Stats).attack)
            this.gameObject.destroy()
         }

         if (other.name == "EnemyGameObject" && this.gameObjectParent instanceof MainGameObject) {
            other.getComponent(Stats).changeHealth(GameObject.find("Main").getComponent(Stats).attack)
            this.gameObject.destroy()
         }
      }
   }
}