class LevelTextController extends Component {
   update() {
        this.gameObject.getComponent(TextLabel).text = "Level - " + Globals.playerLVL
   }
}