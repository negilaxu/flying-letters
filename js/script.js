function setup() {
    createCanvas(windowWidth, windowHeight)
}

function draw() {
    background('#16ab59')
    let w = new Word(mouseX, mouseY, 50)
    w.draw()
}
