export class Pointer {

    constructor(canvas) {

        this.canvas = canvas
        this.x = 0
        this.y = 0
        this.isPressed = false
        this.isReleased = true
        this.hasTarget = false


        this.canvas.addEventListener("pointerdown", (e) => {

            this.isPressed = true
            this.isReleased = false
        })

        this.canvas.addEventListener("pointermove", (e) => {

           this.updatePosition(e)
        })

        this.canvas.addEventListener("pointerup", (e) => {

            this.isPressed = false
            this.isReleased = true
        })

        this.canvas.addEventListener("pointercancel", () => {

            this.isPressed = false
            this.isReleased = true
        })
    }

    updatePosition(e) {

        let rect = this.canvas.getBoundingClientRect()

        this.x = e.clientX - rect.left
        this.y = e.clientY - rect.top
    }

}