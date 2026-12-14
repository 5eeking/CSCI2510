class ExperienceBarController extends Component {
   update() {
        let totalWidth = (Globals.playerXP / Globals.playerXPGoal) * 100
        this.transform.offsetUpperLeft.x = -totalWidth/2
        this.transform.offsetLowerRight.x = totalWidth/2
   }
}