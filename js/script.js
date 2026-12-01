let words;
let pos;
let choices;
let choiceNum;

function setup() {
  createCanvas(windowWidth, windowHeight);
  words = [];
  choices = [
    '"',
    'If',
    'you',
    'really',
    'want',
    'to',
    'be',
    'strong…',
    'Stop',
    'caring',
    'about',
    'what',
    'your',
    'surrounding',
    'thinks',
    'of',
    'you!',
    '"',
    'Saitama (One Punch Man)',
  ];
  choiceNum = 0;
  pos = createVector(100, 100);
}

function draw() {
  background('#16ab59');
  words.forEach(w => {
    w.draw();
  });
  words = words.filter(w => !w.isFinished());
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  pos.x = min(pos.x, windowWidth - 100);
}

function mouseClicked() {
  let choice = choices[choiceNum];

  let w = new Word(mouseX, mouseY, choice);
  words.push(w);

  choiceNum = choiceNum + 1;
  if (choiceNum > choices.length - 1) {
    choiceNum = 0;
  }
}

function keyTyped() {
  let w = new Word(pos.x, pos.y, key);
  words.push(w);
  pos.x = pos.x + 50;
  if (pos.x > windowWidth - 100) {
    pos.x = 100;
  }
}
