import { Engine } from "./engine/engine.js"
import { Phyllotaxis } from "./scenes/spring/phyllotaxis.js"

export class CanvasEngine {

    constructor(canvas, width, height) {

        this.canvas = canvas

        this.width = width 
        this.height = height

        this.engine = new Engine(canvas, this.width, this.height)
        this.engine.setScene(

            new Phyllotaxis(this.width, this.height)

        );

        this.engine.start()

    }
}