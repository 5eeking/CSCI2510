class Settings {
    static layers = ["background", "foreground", "enemy", "player", "projectiles", "UI"]
    static aspectRatio = 16/9
    static cameraWidthInWorldSpace = 1536
    static collisionLayers = [["foreground", "foreground"], ["foreground", "player"], ["foreground", "projectiles"], ["foreground", "enemy"], ["enemy", "projectiles"], ["enemy", "enemy"], ["player", "projectiles"]]
}