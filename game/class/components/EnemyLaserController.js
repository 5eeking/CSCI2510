class EnemyLaserController extends Component {
    update() {
        this.transform.position.y += Time.deltaTime * 200
        let laserDamage = 1

        if (this.transform.position.y < 0) {
            this.gameObject.destroy()
        }

    }
}