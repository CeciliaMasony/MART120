
var shapeXs = [];
var shapeYs = [];
var diameters = [];
var shapeColors = [];
var shapeXSpeeds = [];
var shapeYSpeeds = [];

var mouseShapeX = 170;
var mouseShapeY = 180;

var characterX = 140;
var characterY = 75;

function setup() {
  createCanvas(700, 700);
  colorMode(HSB, 360, 100, 100, 100);

  for (var i = 0; i < 100; i++) {
    shapeXSpeeds[i] = random(-0.3, 0.3);
    shapeYSpeeds[i] = random(-0.3, 0.3);
    shapeXs[i] = getRandomNumber(500);
    shapeYs[i] = getRandomNumber(600);
    diameters[i] = getRandomNumber(30);
  }
}

 function getRandomNumber(number) {
    return Math.floor(Math.random() * number) + 10;
   }

function draw() {
     
     if (mouseX <200){
        background(270,100,100);
       }
       else if (mouseX <450){
        background(0);
       }
       else{
        background(255);
       }

  
  let spacing = 20;
  let noiseScale = 0.003;
  let t = frameCount * 0.005;

  let x = mouseX;
  let y = mouseY;
  let ix = width - mouseX;  
  let iy = height - mouseY; 
  fill(45,100,100);
  ellipse(x, height/2, y, y);
  fill(0,0,100);
  ellipse(ix, height/2, iy, iy);
  noStroke();
  
  for ( let y = spacing / 2; y <  height; y += spacing) {
   for (let x = spacing / 2; x <  width; x += spacing) {
   let n = noise(x * noiseScale, y * noiseScale, t);
   let circleHue = map(n, 0, 1, 100, 360);
   fill(circleHue, 70, 100);
   circle(x, y, n * spacing * 2.5);
   }
  }

   for (var i = 0; i < shapeXs.length; i++) {
     fill(shapeColors[100, 300, 120]);
        circle(shapeXs[i], shapeYs[i], diameters[i]);
        shapeXs[i] += shapeXSpeeds[i];
        shapeYs [i] +=  shapeYSpeeds[i];

        if (shapeXs[i] > width) {
            shapeXs[i] = 20;
        }
        if (shapeXs[i] < 0) {
            shapeXs[i] = width;
        }
        if (shapeYs[i] > height) {
            shapeYs[i] = 0;
        }
        if (shapeYs[i] < 0) {
            shapeYs[i] = height;
        } 
   }

  
   if (mouseShapeX > width - 250 && mouseShapeY > height - 250) {
     push();
     fill("white")
        stroke(50);
        textSize(50);
       textAlign(CENTER,CENTER);
        text("Wow!", width / 2, height / 2);
    pop();
    }

 noStroke();
       rect(mouseShapeX, mouseShapeY, 135,135);
  
   lines();
}
 

  function lines(){
  push();
  stroke(190,70,100);
  strokeWeight(10)


  //Y
  line(132,90,192,255);
  line(340,51,108,385);

  //A
  line(214,365,417,93);
  line(417,93,405,373);
  line(305,249,412,213);

  //Y
  line(487,79,525,255);
  line(481,385,590,68);

  //A
  line(116,424,130,650);
  line(124,555,200,510);
  line(116,424,270,580);

  //R
  line(282,415,298,620);
  line(282,415,414,397);
  line(414,397,434,484);
  line(434,482,296,538);
  line(296,538,494,595);

  //T
  line(465,416,645,429);
  line(566,425,536,595);
  

  pop();
}


function mouseClicked()
{
    mouseShapeX = mouseX;
    mouseShapeY = mouseY;
}


function colorRandom() {
    var num=Math.floor(Math.random()*0x1000000);
    return '#' +('00000'+num.toString(16)).substr(-6);
}

