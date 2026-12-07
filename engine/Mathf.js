class Mathf {
    static lerpNumber(current, goal, percent) {
        return (goal - current) * percent + current
    }
    
    static lerpVector(current, goal, percent) {
        return new Vector2((goal.x - current.x) * percent + current.x, (goal.y - current.y) * percent + current.y)
    }

    static getRandomInteger(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    // static findPosition(gameObject, others, boundingGameObject, offset = 0) {
        
    //     let boundingBox = boundingGameObject.transform.position

    //     minX = boundingBox.x + offset
    //     minY = table.tr
    // }
}