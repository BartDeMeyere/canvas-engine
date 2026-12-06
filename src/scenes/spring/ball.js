export class Ball {

    constructor(x, y, size) {

        this.x = x
        this.y = y
        this.originX = this.x 
        this.originY = this.y
        this.size = size
        this.velocity = { x: 0, y: 0 }
        this.spring = .03
        this.friction = .95

    }

    draw(ctx) {

        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2)
        ctx.lineWidth = .3
        ctx.fillStyle = "#000000"
        ctx.strokeStyle = "#736c6c"
        ctx.fill()
        ctx.stroke()
        ctx.closePath()

    }

    repel(x , y , repelRadius , strength){

        let dx = this.x - x
        let dy = this.y - y
        let dist = Math.sqrt(dx * dx + dy * dy)

        if (dist === 0 || dist >= repelRadius || repelRadius <= 0) return

        let force = (repelRadius - dist) / repelRadius * strength
        this.velocity.x += (dx / dist) * force
        this.velocity.y += (dy / dist) * force
    }

    update() {

        let dx = this.originX - this.x
        let dy = this.originY - this.y

        this.velocity.x += dx * this.spring
        this.velocity.y += dy * this.spring
 
        this.velocity.x *= this.friction
        this.velocity.y *= this.friction
 
        this.x += this.velocity.x
        this.y += this.velocity.y 

    }

}