outeyeL = 100;
outeyeR = 100;
ineyeL = 60;
ineyeR = 60;
mouthSize = 120;
mouthSt = 0;
mouthEn = 180;
browSize = 40;

let go = false;

function setup() {
  createCanvas(500, 500);
  angleMode(DEGREES);
}

// background canvas 
function draw() {
  background(220);
  let c1 = color(25,25,112);
  let c2 = color(135,206,250);

  for (let y = 0; y < height; y++){
    let t = map(y,0,height,0,1);
    let c = lerpColor(c1, c2, t);
    stroke(c);
    line(0,y,width,y);
  }
  
  stroke(255);     
  strokeWeight(3);
  let spacing = 50;
  for (let x = 0; x <= width; x += spacing) {
    line(x, 0, x, height);
  }
  
  for (let y = 0; y <= height; y += spacing) {
    line(0, y, width, y);
  } 
  
  if (go){
    randFace();
    go = false; 
  }
  
  face(width/2, height/2);
}
  
function keyPressed(){
  if(key === 'c'){
    go = true;
  }
}


function randFace(){
  outeyeL = int(random(100,150));
  outeyeR = int(random(100,150));
  ineyeL = int(random(50,70));
  ineyeR = int(random(50,70));
  mouthSize = int(random(50,200));
  mouthSt = int(random(0,95));
  if (mouthSt < 180){
    mouthEn= 180 - mouthSt;
  }
  browSize = int(random(40, 90));
} 


function face(x,y){
// face part
  fill("#FFCB3A");
  noStroke();
  ellipse(x, y, 350, 350);
  pop();
  

// eye
  push();
  fill("white");
  ellipse(x - 75, y - 30, outeyeL,outeyeL);
  ellipse(x + 75, y - 30, outeyeR,outeyeR);
  
  push();
  fill("black");
  let maxOffsetL = (outeyeL - ineyeL) / 2;  
  let pupilLX = constrain(map(mouseX, 0, width, -maxOffsetL, maxOffsetL), -maxOffsetL, maxOffsetL);
  let pupilLY = constrain(map(mouseY, 0, height, -maxOffsetL, maxOffsetL), -maxOffsetL, maxOffsetL);
  ellipse(x - 75 + pupilLX, y - 30 + pupilLY, ineyeL, ineyeL);

  let maxOffsetR = (outeyeR - ineyeR) / 2;  
  let pupilRX = constrain(map(mouseX, 0, width, -maxOffsetR, maxOffsetR), -maxOffsetR, maxOffsetR);
  let pupilRY = constrain(map(mouseY, 0, height, -maxOffsetR, maxOffsetR), -maxOffsetR, maxOffsetR);
  ellipse(x + 75 + pupilRX, y - 30 + pupilRY, ineyeR, ineyeR);

  pop();
  
  
// mouth
  push();
  stroke("#451E11");
  strokeWeight(15);
  noFill();
  arc(x, y + 50, mouthSize, mouthSize, mouthSt, mouthEn);
  pop();

// Brows
  push();
  stroke("#451E11");
  strokeWeight(10);
  noFill();
  arc(x - 75, y - 90, 70, browSize, 180, 0); 
  arc(x + 75, y - 90, 70, browSize, 180, 0);
  pop();
}  
  