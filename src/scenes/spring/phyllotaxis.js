import { Ball } from "./ball.js"

export class Phyllotaxis {

    constructor() {

        this.balls = []
        this.centerX = null
        this.centerY = null
    }

    init(width, height, pointer) {

        this.balls = []
        this.n = 0
        this.c = 8
        this.pointer = pointer
        this.centerX = width / 2
        this.centerY = height / 2
        this.createBalls()
    }


    render(ctx) {

        for (let ball of this.balls) {

            ball.draw(ctx)

        }

    }

    createBalls() {

        for (let i = 0; i < 2500; i++) {

            let a = this.n * 137.5 * (Math.PI / 180)
            let r = this.c * Math.sqrt(this.n)

            let x = r * Math.cos(a) + this.centerX
            let y = r * Math.sin(a) + this.centerY

            let color = "hsl(" + (a - r) + ",80%,50%)"


            this.n++

            this.balls.push(new Ball(x, y, 10, color))



        }

        console.log(this.balls)
    }

    update() {

        let x = this.pointer.x
        let y = this.pointer.y

        for (let ball of this.balls) {

            ball.repel(x, y, 120, 5)
            ball.update()

        }

    }
}