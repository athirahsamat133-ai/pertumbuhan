let soil_mosture = 0
basic.showString("Hello!")
basic.forever(function () {
    soil_mosture = pins.analogReadPin(AnalogReadWritePin.P2)
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(soil_mosture)
    }
    if (soil_mosture) {
        rekabit.setAllRgbPixelsColor(0xff0000)
        basic.showIcon(IconNames.Sad)
        rekabit.runMotor(MotorChannel.M2, MotorDirection.Forward, 128)
        basic.pause(5000)
        rekabit.brakeMotor(MotorChannel.M1)
    } else {
        rekabit.setAllRgbPixelsColor(0x00ff00)
        basic.showIcon(IconNames.Happy)
    }
})
