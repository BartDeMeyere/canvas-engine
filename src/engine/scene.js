export class Scene {

    constructor(engine) {

        this.canvas = engine.canvas
        this.ctx = this.canvas.getContext("2d")
        this.pointer = engine.pointer
        this.activeScene = null

    }

    setActiveScene(scene) {

        this.activeScene = scene
    }

    update() {

        if (!this.activeScene) return
        this.activeScene.update()
    }

    render() {

        if (!this.activeScene) return

        //tekenen via de canvas drawing context
        this.ctx.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight)

        this.activeScene.render(this.ctx)

    }
}