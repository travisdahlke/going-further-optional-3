controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (truck.vx < 1000) {
        truck.ax = 200
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`empty cave`, function (sprite, location) {
    game.over(true)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (jumps <= 1) {
        truck.vy = -200
        music.play(music.melodyPlayable(music.jumpDown), music.PlaybackMode.InBackground)
        jumps += 1
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`spikes`, function (sprite, location) {
    game.over(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`spikes-up`, function (sprite, location) {
    game.over(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`acid`, function (sprite, location) {
    game.over(false)
})
let jumps = 0
let truck: Sprite = null
scene.setBackgroundImage(assets.image`background`)
tiles.setCurrentTilemap(tilemap`level10`)
truck = sprites.create(assets.image`truck2`, SpriteKind.Player)
truck.ay = 500
truck.vx = 100
scene.cameraFollowSprite(truck)
animation.runImageAnimation(
truck,
assets.animation`truck1 animated`,
100,
true
)
music.play(music.createSong(hex`00780004080100`), music.PlaybackMode.LoopingInBackground)
game.onUpdateInterval(500, function () {
    if (truck.tileKindAt(TileDirection.Bottom, assets.tile`road`)) {
        jumps = 0
    }
    if (truck.vx >= 100) {
        truck.ax = 0
    }
})
