class RectTransform extends Transform {
    anchorMin = new Vector2(0, 0)
    anchorMax = new Vector2(0, 0)

    offsetUpperLeft = new Vector2(0, 0)
    offsetLowerRight = new Vector2(0, 0)

    useLetterBoxing = false

    setPosition(min, max, left, right, letter = false) {
        this.anchorMin = min
        this.anchorMax = max
        this.offsetUpperLeft = left
        this.offsetLowerRight = right
        this.useLetterBoxing = letter
    }
}