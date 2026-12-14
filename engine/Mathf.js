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

    static getAngularPosition(position, angle) {
        let xPos = position.x + 50 * Math.cos(angle)
        let yPos = position.y + 50 * Math.sin(angle)
        return new Vector2(xPos, yPos)
    }

    static getAngleBetweenTwoPoints(positionOne, positionTwo) {
        let x = positionOne.x - positionTwo.x
        let y = positionOne.y - positionTwo.y
        let angle = Math.atan2(y, x)
        return angle
    }

    static getAngularVelocity(speed, angle) {
        return new Vector2(speed * Math.cos(angle), speed * Math.sin(angle))
    }

    static leavesCameraSpace(position) {
        if (position.x < Camera.main.transform.position.x - Engine.canvas.width || 
            position.x > Camera.main.transform.position.x + Engine.canvas.width ||
            position.y < Camera.main.transform.position.y - Engine.canvas.height ||
            position.y > Camera.main.transform.position.y + Engine.canvas.height) {
            return true
        }

        return false
    }

    static withinObjectWidth(positionOne, positionTwo, halfWidth) {
        if (positionOne.x < positionTwo.x + halfWidth &&
            positionOne.x > positionTwo.x - halfWidth) {
                return true
        }
        
        return false
    }

    static getDistance(positionOne, positionTwo) {
        return new Vector2(Math.abs(positionOne.x - positionTwo.x), Math.abs(positionOne.y - positionTwo.y))
    }

    // static findPosition(gameObject, others, boundingGameObject, offset = 0) {
        
    //     let boundingBox = boundingGameObject.transform.position

    //     minX = boundingBox.x + offset
    //     minY = table.tr
    // }
}