class DashController extends Component {
    /*** Dash cooldown bar controller */
    update() {

        // Updates the dash cooldown until it is available again.
        if (Globals.dashCooldown < 100) {
            Globals.dashCooldown -= 1
            this.transform.offsetUpperLeft.x += 1
        } else {
            this.transform.offsetUpperLeft.x = -110
        }
    }
}