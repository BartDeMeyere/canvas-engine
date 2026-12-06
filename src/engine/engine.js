import { keyboardController } from "./keyboardcontroller.js"
import { Pointer } from "./pointer.js"
import { Scene } from "./scene.js"

export class Engine {

    constructor(canvas, width, height) {

        this.canvas = canvas

        this.width = width
        this.height = height

        this.ctx = this.canvas.getContext("2d")
        this.dpr = devicePixelRatio || 1

        this.resize(width, height)

        this.pointer = new Pointer(this.canvas)
        this.keyboardcontroller = new keyboardController()
        this.scene = new Scene(this)

        window.addEventListener("resize", () => {
            this.resize(window.innerWidth, window.innerHeight)

            if (this.scene.activeScene) {
                this.scene.activeScene.init(this.width, this.height, this.pointer)
            }
        })

    }

    resize(width, height) {

        this.width = width
        this.height = height
        this.dpr = window.devicePixelRatio || 1

        this.canvas.width = width * this.dpr
        this.canvas.height = height * this.dpr

        this.canvas.style.width = width + "px"
        this.canvas.style.height = height + "px"

        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    }

    setScene(scene) {

        this.scene.activeScene = scene
        scene.init(this.width, this.height , this.pointer)

    }

    start() {

        const loop = () => {

            this.scene.update();
            this.scene.render();

            requestAnimationFrame(loop);
        };

        loop();
    }
}