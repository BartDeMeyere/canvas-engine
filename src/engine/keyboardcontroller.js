export class keyboardController{

    constructor(){

        this.log = []

        document.addEventListener("keydown" , (e) => {

            this.log.push(e.key)
            console.clear()
            console.log(this.log)
        })
    }
}