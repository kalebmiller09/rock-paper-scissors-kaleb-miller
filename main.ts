let Number2 = 0
input.onGesture(Gesture.Shake, function () {
    Number2 = randint(1, 3)
    basic.pause(100)
    if (Number2 == 1) {
        basic.showIcon(IconNames.SmallSquare)
    }
    if (Number2 == 2) {
        basic.showIcon(IconNames.Square)
    }
    if (Number2 == 3) {
        basic.showIcon(IconNames.Scissors)
    }
})
