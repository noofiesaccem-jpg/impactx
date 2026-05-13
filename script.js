const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 350;
canvas.height = window.innerHeight;

// =========================
// ELEMENTS
// =========================

const threeDBtn =
document.getElementById(
"threeDBtn"
);


const mass1 = document.getElementById("mass1");
const velocity1 = document.getElementById("velocity1");

const mass2 = document.getElementById("mass2");
const velocity2 = document.getElementById("velocity2");

const mass1Value = document.getElementById("mass1Value");
const velocity1Value = document.getElementById("velocity1Value");

const mass2Value = document.getElementById("mass2Value");
const velocity2Value = document.getElementById("velocity2Value");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const carModeBtn = document.getElementById("carModeBtn");
const rocketModeBtn = document.getElementById("rocketModeBtn");

const beforeMomentum =
document.getElementById("beforeMomentum");

const afterMomentum =
document.getElementById("afterMomentum");

const finalVelocity =
document.getElementById("finalVelocity");

const impactForce =
document.getElementById("impactForce");

const damageLevel =
document.getElementById("damageLevel");

// =========================
// VARIABLES
// =========================


let is3D = false;


let mode = "car";

let v1;
let v2;

let collision = false;

let animationId;

let particles = [];

let flash = 0;

let shake = 0;

// =========================
// SLIDERS
// =========================

mass1.oninput = () =>
mass1Value.textContent = mass1.value;

velocity1.oninput = () =>
velocity1Value.textContent = velocity1.value;

mass2.oninput = () =>
mass2Value.textContent = mass2.value;

velocity2.oninput = () =>
velocity2Value.textContent = velocity2.value;

// =========================
// RESET
// =========================

function resetSimulation(){

  const size1 =
  90 + mass1.value / 20;

  const size2 =
  90 + mass2.value / 20;

  v1 = {

    x:100,

    y:canvas.height/2 + 20,

    width:size1,

    height:size1 * 0.5,

    color:"#38bdf8",

    mass:Number(mass1.value),

    velocity:Number(velocity1.value)
  };

  v2 = {

    x:canvas.width - 320,

    y:canvas.height/2 + 20,

    width:size2,

    height:size2 * 0.5,

    color:"#ef4444",

    mass:Number(mass2.value),

    velocity:Number(velocity2.value)
  };

  collision = false;

  particles = [];

  flash = 0;

  drawScene();
}

// =========================
// BACKGROUND
// =========================

function drawRoad(){

  // SKY GRADIENT

  const sky =
  ctx.createLinearGradient(
    0,
    0,
    0,
    canvas.height
  );

  sky.addColorStop(0,"#0f172a");
  sky.addColorStop(1,"#1e293b");

  ctx.fillStyle = sky;

  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  // GLOWING SUN

  const sun =
  ctx.createRadialGradient(
    canvas.width/2,
    140,
    20,
    canvas.width/2,
    140,
    220
  );

  sun.addColorStop(
    0,
    "rgba(255,180,120,0.9)"
  );

  sun.addColorStop(
    1,
    "rgba(255,180,120,0)"
  );

  ctx.fillStyle = sun;

  ctx.beginPath();

  ctx.arc(
    canvas.width/2,
    140,
    220,
    0,
    Math.PI*2
  );

  ctx.fill();

  // STARS

  for(let i=0;i<80;i++){

    ctx.fillStyle =
    "rgba(255,255,255,0.8)";

    ctx.beginPath();

    ctx.arc(
      Math.random()*canvas.width,
      Math.random()*300,
      Math.random()*2,
      0,
      Math.PI*2
    );

    ctx.fill();
  }


  // =========================
// CLOUDS
// =========================

const clouds = [

{ x:140, y:90, w:180, h:40 },
{ x:420, y:150, w:220, h:50 },
{ x:760, y:110, w:200, h:45 },
{ x:1080, y:170, w:240, h:55 }

];

clouds.forEach(c=>{

const gradient =
ctx.createLinearGradient(
c.x,
c.y,
c.x,
c.y + c.h
);

gradient.addColorStop(
0,
"rgba(255,255,255,0.10)"
);

gradient.addColorStop(
1,
"rgba(255,255,255,0.02)"
);

ctx.fillStyle = gradient;

ctx.shadowBlur = 25;

ctx.shadowColor =
"rgba(255,255,255,0.08)";

ctx.beginPath();

ctx.roundRect(
c.x,
c.y,
c.w,
c.h,
30
);

ctx.fill();

ctx.shadowBlur = 0;
});


// =========================
// UAE LANDMARK SKYLINE
// =========================

const skylineY =
canvas.height/2 + 95;

// CITY GLOW

const cityGlow =
ctx.createLinearGradient(
0,
skylineY - 450,
0,
skylineY
);

cityGlow.addColorStop(
0,
"rgba(56,189,248,0.18)"
);

cityGlow.addColorStop(
1,
"rgba(56,189,248,0)"
);

ctx.fillStyle = cityGlow;

ctx.fillRect(
0,
skylineY - 500,
canvas.width,
500);

// =========================
// BURJ KHALIFA
// =========================

const burjX = 520;

ctx.fillStyle =
"rgba(10,10,15,0.98)";

// MAIN TOWER

ctx.fillRect(
burjX,
skylineY - 360,
40,
360
);

// STEPS

ctx.fillRect(
burjX - 18,
skylineY - 290,
18,
290
);

ctx.fillRect(
burjX + 40,
skylineY - 240,
18,
240
);

ctx.fillRect(
burjX - 30,
skylineY - 190,
12,
190
);

ctx.fillRect(
burjX + 58,
skylineY - 160,
12,
160
);

// SPIRE

ctx.beginPath();

ctx.moveTo(
burjX + 20,
skylineY - 360
);

ctx.lineTo(
burjX + 20,
skylineY - 470
);

ctx.strokeStyle =
"rgba(125,211,252,0.9)";

ctx.lineWidth = 3;

ctx.stroke();

// WINDOWS

for(
let y = skylineY - 340;
y < skylineY - 20;
y += 16
){

ctx.fillStyle =
"rgba(255,220,120,0.85)";

ctx.fillRect(
burjX + 8,
y,
5,
8
);

ctx.fillRect(
burjX + 26,
y,
5,
8
);
}

// GLOW

ctx.shadowBlur = 35;

ctx.shadowColor =
"rgba(56,189,248,0.4)";

ctx.strokeStyle =
"rgba(125,211,252,0.5)";

ctx.strokeRect(
burjX,
skylineY - 360,
40,
360
);

ctx.shadowBlur = 0;

// =========================
// BURJ AL ARAB
// =========================

const sailX = 760;

// CURVED BODY

ctx.beginPath();

ctx.moveTo(
sailX,
skylineY
);

ctx.quadraticCurveTo(
sailX - 70,
skylineY - 180,
sailX,
skylineY - 300
);

ctx.lineTo(
sailX + 40,
skylineY - 300
);

ctx.quadraticCurveTo(
sailX - 10,
skylineY - 160,
sailX + 40,
skylineY
);

ctx.closePath();

ctx.fillStyle =
"rgba(12,12,18,0.97)";

ctx.fill();

// OUTLINE

ctx.shadowBlur = 25;

ctx.shadowColor =
"rgba(56,189,248,0.35)";

ctx.strokeStyle =
"rgba(125,211,252,0.6)";

ctx.lineWidth = 3;

ctx.stroke();

ctx.shadowBlur = 0;

// HELIPAD

ctx.fillStyle =
"rgba(16,185,129,0.95)";

ctx.fillRect(
sailX + 15,
skylineY - 250,
40,
8
);

// WINDOWS

for(
let y = skylineY - 270;
y < skylineY - 30;
y += 18
){

ctx.fillStyle =
"rgba(255,220,120,0.85)";

ctx.fillRect(
sailX + 8,
y,
5,
8
);
}

// =========================
// ETIHAD TOWERS
// =========================

for(let i=0;i<4;i++){

const x =
160 + i*55;

const h =
180 + i*35;

ctx.beginPath();

ctx.roundRect(
x,
skylineY - h,
42,
h,
12
);

ctx.fillStyle =
"rgba(12,12,18,0.96)";

ctx.fill();

ctx.shadowBlur = 20;

ctx.shadowColor =
"rgba(56,189,248,0.25)";

ctx.strokeStyle =
"rgba(125,211,252,0.35)";

ctx.stroke();

ctx.shadowBlur = 0;

// WINDOWS

for(
let y = skylineY - h + 15;
y < skylineY - 20;
y += 18
){

ctx.fillStyle =
"rgba(255,220,120,0.8)";

ctx.fillRect(
x + 10,
y,
4,
7
);

ctx.fillRect(
x + 26,
y,
4,
7
);
}
}

// =========================
// EXTRA DUBAI BUILDINGS
// =========================

const towers = [

{ x:930,w:60,h:220 },
{ x:1020,w:75,h:170 },
{ x:1120,w:90,h:250 }

];

towers.forEach(t=>{

ctx.fillStyle =
"rgba(10,10,15,0.95)";

ctx.fillRect(
t.x,
skylineY - t.h,
t.w,
t.h
);

ctx.shadowBlur = 18;

ctx.shadowColor =
"rgba(56,189,248,0.25)";

ctx.strokeStyle =
"rgba(125,211,252,0.25)";

ctx.strokeRect(
t.x,
skylineY - t.h,
t.w,
t.h
);

ctx.shadowBlur = 0;

// WINDOWS

for(
let y = skylineY - t.h + 15;
y < skylineY - 20;
y += 18
){

for(
let x = t.x + 10;
x < t.x + t.w - 10;
x += 16
){

if(
Math.floor(x+y)%30 < 16
){

ctx.fillStyle =
"rgba(255,220,120,0.8)";

ctx.fillRect(
x,
y,
5,
7
);
}
}
}
});

// =========================
// PALM TREES
// =========================

for(let i=0;i<6;i++){

const x =
100 + i*220;

ctx.fillStyle =
"rgba(20,20,20,0.95)";

ctx.fillRect(
x,
skylineY - 70,
8,
70
);

ctx.beginPath();

ctx.arc(
x + 4,
skylineY - 82,
24,
0,
Math.PI*2
);

ctx.fillStyle =
"rgba(16,185,129,0.9)";

ctx.shadowBlur = 20;

ctx.shadowColor =
"rgba(16,185,129,0.8)";

ctx.fill();

ctx.shadowBlur = 0;
}

// =========================
// FOG
// =========================

const fog =
ctx.createLinearGradient(
0,
skylineY - 20,
0,
skylineY + 120
);

fog.addColorStop(
0,
"rgba(255,255,255,0.04)"
);

fog.addColorStop(
1,
"rgba(255,255,255,0)"
);

ctx.fillStyle = fog;

ctx.fillRect(
0,
skylineY - 20,
canvas.width,
140
);

  // ROAD

  ctx.fillStyle =
"rgba(56,189,248,0.08)";

ctx.fillRect(
0,
canvas.height/2 + 100,
canvas.width,
180
);

  ctx.fillStyle =
  "#2b2b2b";

  ctx.fillRect(
    0,
    canvas.height/2 + 100,
    canvas.width,
    180
  );

  // ROAD GLOW

  ctx.shadowBlur = 40;

  // ROAD LINES

  ctx.strokeStyle =
  "white";

  ctx.lineWidth = 5;

  for(let i=0;i<canvas.width;i+=100){

    ctx.beginPath();

    ctx.moveTo(
      i,
      canvas.height/2 + 190
    );

    ctx.lineTo(
      i+50,
      canvas.height/2 + 190
    );

    ctx.stroke();
  }

  // UAE TEXT

  ctx.fillStyle =
  "rgba(255,255,255,0.15)";

  ctx.font =
  "28px Arial";

  ctx.fillText(
    "UAE Physics Innovation",
    40,
    70
  );
}

// =========================
// VEHICLES
// =========================

function drawVehicle(v){

ctx.save();

// =========================
// LIGHTS
// =========================

ctx.shadowBlur = 20;

ctx.shadowColor = "white";

ctx.fillStyle = "white";

ctx.fillRect(
v.x + v.width - 5,
v.y + 10,
10,
8
);

// TAILLIGHTS

ctx.shadowColor = "red";

ctx.fillStyle = "red";

ctx.fillRect(
v.x - 5,
v.y + 10,
8,
8
);

ctx.shadowBlur = 0;

// =========================
// SHADOW
// =========================

ctx.fillStyle =
"rgba(0,0,0,0.35)";

ctx.beginPath();

ctx.ellipse(
v.x + v.width/2,
v.y + v.height + 10,
v.width*0.45,
v.height*0.22,
0,
0,
Math.PI*2
);

ctx.fill();

// =========================
// 3D MODE
// =========================

if(is3D){

// BODY GRADIENT

const bodyGradient =
ctx.createLinearGradient(
v.x,
v.y,
v.x,
v.y + v.height
);

bodyGradient.addColorStop(
0,
"#ff8a8a"
);

bodyGradient.addColorStop(
0.45,
v.color
);

bodyGradient.addColorStop(
1,
"#7f1d1d"
);

ctx.fillStyle =
bodyGradient;

// MAIN BODY

ctx.beginPath();

ctx.moveTo(
v.x + 20,
v.y + v.height
);

ctx.quadraticCurveTo(
v.x + v.width*0.5,
v.y + v.height*0.82,
v.x + v.width - 15,
v.y + v.height
);

ctx.lineTo(
v.x + v.width,
v.y + v.height*0.58
);

ctx.quadraticCurveTo(
v.x + v.width*0.92,
v.y + 5,
v.x + v.width*0.58,
v.y
);

ctx.lineTo(
v.x + v.width*0.28,
v.y + 5
);

ctx.quadraticCurveTo(
v.x + 35,
v.y + 8,
v.x + 10,
v.y + v.height*0.58
);

ctx.closePath();

ctx.fill();

// =========================
// SIDE DEPTH
// =========================

ctx.beginPath();

ctx.moveTo(
v.x + v.width,
v.y + v.height*0.58
);

ctx.lineTo(
v.x + v.width + 28,
v.y + v.height*0.45
);

ctx.lineTo(
v.x + v.width + 28,
v.y + v.height - 6
);

ctx.lineTo(
v.x + v.width - 10,
v.y + v.height
);

ctx.closePath();

ctx.fillStyle =
"rgba(0,0,0,0.28)";

ctx.fill();

// =========================
// ROOF
// =========================

ctx.beginPath();

ctx.moveTo(
v.x + v.width*0.33,
v.y + 12
);

ctx.lineTo(
v.x + v.width*0.57,
v.y + 12
);

ctx.lineTo(
v.x + v.width*0.72,
v.y + v.height*0.42
);

ctx.lineTo(
v.x + v.width*0.42,
v.y + v.height*0.42
);

ctx.closePath();

ctx.fillStyle =
"rgba(20,20,30,0.96)";

ctx.fill();

// ROOF DEPTH

ctx.beginPath();

ctx.moveTo(
v.x + v.width*0.57,
v.y + 12
);

ctx.lineTo(
v.x + v.width*0.57 + 18,
v.y + 2
);

ctx.lineTo(
v.x + v.width*0.72 + 18,
v.y + v.height*0.42 - 10
);

ctx.lineTo(
v.x + v.width*0.72,
v.y + v.height*0.42
);

ctx.closePath();

ctx.fillStyle =
"rgba(255,255,255,0.08)";

ctx.fill();

// =========================
// FRONT LIGHT
// =========================

ctx.beginPath();

ctx.ellipse(
v.x + v.width*0.9,
v.y + v.height*0.35,
10,
5,
-0.5,
0,
Math.PI*2
);

ctx.fillStyle =
"white";

ctx.shadowBlur = 20;

ctx.shadowColor =
"white";

ctx.fill();

ctx.shadowBlur = 0;

// =========================
// AIR INTAKE
// =========================

ctx.beginPath();

ctx.ellipse(
v.x + v.width*0.22,
v.y + v.height*0.45,
15,
7,
-0.3,
0,
Math.PI*2
);

ctx.fillStyle =
"rgba(0,0,0,0.5)";

ctx.fill();

// =========================
// WHEELS
// =========================

function drawWheel(x,y,r){

// TIRE

ctx.beginPath();

ctx.arc(
x,
y,
r,
0,
Math.PI*2
);

ctx.fillStyle =
"#111";

ctx.fill();

// RIM

ctx.beginPath();

ctx.arc(
x,
y,
r*0.65,
0,
Math.PI*2
);

const rimGradient =
ctx.createRadialGradient(
x,
y,
2,
x,
y,
r
);

rimGradient.addColorStop(
0,
"#f8fafc"
);

rimGradient.addColorStop(
1,
"#52525b"
);

ctx.fillStyle =
rimGradient;

ctx.fill();

// SPOKES

ctx.strokeStyle =
"#d4d4d8";

ctx.lineWidth = 3;

for(let i=0;i<5;i++){

const angle =
(i/5)*Math.PI*2;

ctx.beginPath();

ctx.moveTo(x,y);

ctx.lineTo(
x + Math.cos(angle)*r*0.55,
y + Math.sin(angle)*r*0.55
);

ctx.stroke();
}
}

drawWheel(
v.x + v.width*0.25,
v.y + v.height,
v.height*0.32
);

drawWheel(
v.x + v.width*0.78,
v.y + v.height,
v.height*0.32
);

// =========================
// BODY HIGHLIGHT
// =========================

ctx.beginPath();

ctx.moveTo(
v.x + 35,
v.y + 18
);

ctx.quadraticCurveTo(
v.x + v.width*0.55,
v.y - 10,
v.x + v.width - 30,
v.y + 35
);

ctx.strokeStyle =
"rgba(255,255,255,0.22)";

ctx.lineWidth = 3;

ctx.stroke();

// =========================
// UNDERGLOW
// =========================

ctx.shadowBlur = 30;

ctx.shadowColor =
v.color;

ctx.strokeStyle =
v.color;

ctx.lineWidth = 2;

ctx.stroke();

ctx.shadowBlur = 0;
}

// =========================
// NORMAL MODE
// =========================

else{

// =========================
// CAR
// =========================

if(mode === "car"){

ctx.fillStyle = v.color;

// BODY

ctx.fillRect(
v.x,
v.y,
v.width,
v.height
);

// TOP

ctx.fillRect(
v.x + v.width*0.2,
v.y - v.height*0.35,
v.width*0.6,
v.height*0.4
);

// WINDOWS

ctx.fillStyle =
"rgba(255,255,255,0.3)";

ctx.fillRect(
v.x + v.width*0.3,
v.y - v.height*0.23,
v.width*0.14,
v.height*0.16
);

ctx.fillRect(
v.x + v.width*0.56,
v.y - v.height*0.23,
v.width*0.14,
v.height*0.16
);

// WHEELS

ctx.fillStyle = "black";

ctx.beginPath();

ctx.arc(
v.x + v.width*0.2,
v.y + v.height,
v.height*0.2,
0,
Math.PI*2
);

ctx.fill();

ctx.beginPath();

ctx.arc(
v.x + v.width*0.8,
v.y + v.height,
v.height*0.2,
0,
Math.PI*2
);

ctx.fill();
}

// =========================
// ROCKET
// =========================

else{

ctx.fillStyle = v.color;

ctx.fillRect(
v.x,
v.y,
v.width,
v.height
);

ctx.beginPath();

ctx.moveTo(
v.x + v.width,
v.y
);

ctx.lineTo(
v.x + v.width + 40,
v.y + v.height/2
);

ctx.lineTo(
v.x + v.width,
v.y + v.height
);

ctx.closePath();

ctx.fill();

// FIRE

ctx.fillStyle = "orange";

ctx.beginPath();

ctx.moveTo(
v.x,
v.y + v.height/2
);

ctx.lineTo(
v.x - 35,
v.y + 10
);

ctx.lineTo(
v.x - 35,
v.y + v.height - 10
);

ctx.closePath();

ctx.fill();
}
}

ctx.restore();
}


// =========================
// PARTICLES
// =========================

function createParticles(x,y,amount){

  particles = [];

  for(let i=0;i<amount;i++){

    particles.push({

      x:x,

      y:y,

      size:
      Math.random()*6 + 2,

      speedX:
      (Math.random()-0.5)*14,

      speedY:
      (Math.random()-0.5)*14,

      life:100
    });
  }
}

function drawParticles(){

  particles.forEach(p=>{

    ctx.fillStyle =
    `rgba(255,140,0,${
      p.life/100
    })`;

    ctx.beginPath();

    ctx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI*2
    );

    ctx.fill();

    p.x += p.speedX;

    p.y += p.speedY;

    p.life -= 2;
  });

  particles =
  particles.filter(
    p=>p.life>0
  );
}

// =========================
// LABELS
// =========================

function drawLabels(){

  ctx.fillStyle =
  "white";

  ctx.font =
  "18px Arial";

  ctx.fillText(
    `${v1.velocity.toFixed(1)} m/s`,
    v1.x,
    v1.y - 20
  );

  ctx.fillText(
    `${v2.velocity.toFixed(1)} m/s`,
    v2.x,
    v2.y - 20
  );
}

// =========================
// SCENE
// =========================

function drawScene(){

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  drawRoad();
// =========================
// UAE CONNECTION
// =========================

// UAE FLAG

ctx.fillStyle = "#ff0000";

ctx.fillRect(
  canvas.width - 170,
  40,
  22,
  66
);

ctx.fillStyle = "#009a49";

ctx.fillRect(
  canvas.width - 148,
  40,
  60,
  22
);

ctx.fillStyle = "white";

ctx.fillRect(
  canvas.width - 148,
  62,
  60,
  22
);

ctx.fillStyle = "black";

ctx.fillRect(
  canvas.width - 148,
  84,
  60,
  22
);

// UAE TITLE

ctx.fillStyle =
"rgba(255,255,255,0.9)";

ctx.font =
"20px Arial";

ctx.fillText(
  "Made in UAE",
  canvas.width - 240,
  145
);



// STUDENT CREDIT

ctx.fillStyle =
"rgba(255,255,255,0.85)";

ctx.font =
"18px Arial";

ctx.fillText(
  "Created by Noof Hamed • Class 11/A3",
  40,
  canvas.height - 40
);


  drawVehicle(v1);

  drawVehicle(v2);

  drawLabels();

  drawParticles();

  // TITLE

  ctx.fillStyle =
  "rgba(255,255,255,0.08)";

  ctx.font =
  "60px Arial";

  ctx.fillText(
    "IMPACT.X",
    canvas.width/2 - 180,
    90
  );

  // FLASH

  if(flash > 0){

    ctx.fillStyle =
    `rgba(255,255,255,${
      flash/20
    })`;

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    flash--;
  }
}

// =========================
// COLLISION
// =========================

function handleCollision(){

  const oldV1 =
  v1.velocity;

  const oldV2 =
  v2.velocity;

  // MOMENTUM

  const totalBefore =
  (v1.mass * oldV1)
  +
  (v2.mass * oldV2);

  const sharedVelocity =
  totalBefore /
  (v1.mass + v2.mass);

  // IMPACT SPEED

  const impactSpeed =
  Math.abs(oldV1 - oldV2);

  // COLLISION TIME

  const collisionTime = 0.12;

  // PERFECT INELASTIC COLLISION

  v1.velocity =
  sharedVelocity;

  v2.velocity =
  sharedVelocity;

  // DAMAGE ANALYSIS

  let damage =
  "MINOR DAMAGE";

  let severity =
  "LOW COLLISION";

  let reason =
  "Low collision because of lower speed and lower momentum.";

  if(impactSpeed > 40){

    damage =
    "MODERATE DAMAGE";

    severity =
    "MEDIUM COLLISION";

    reason =
    "Moderate collision caused by medium speed impact.";
  }

  if(impactSpeed > 80){

    damage =
    "SEVERE DAMAGE";

    severity =
    "HIGH COLLISION";

    reason =
    "High collision caused by high speed and high mass.";
  }

  if(impactSpeed > 130){

    damage =
    "EXTREME STRUCTURAL FAILURE";

    severity =
    "EXTREME COLLISION";

    reason =
    "Extreme collision caused by VERY HIGH SPEED and VERY HIGH MASS.";
  }

  // DEFORMATION

  const deformAmount =
  Math.min(impactSpeed / 2,60);

  v1.width -= deformAmount;

  v2.width -= deformAmount;

  // EFFECTS

  createParticles(
    (v1.x + v2.x)/2,
    v1.y + 20,
    Math.floor(impactSpeed * 2)
  );

  flash =
  Math.min(
    Math.floor(impactSpeed / 2),
    20
  );

  shake =
  impactSpeed;

  // MOMENTUM AFTER

  const totalAfter =
  (v1.mass * v1.velocity)
  +
  (v2.mass * v2.velocity);

  // RESULTS

  beforeMomentum.innerHTML =
  `
  <strong>Before Momentum</strong>
  <br><br>
  ${totalBefore.toFixed(2)}
  kg·m/s
  `;

  afterMomentum.innerHTML =
  `
  <strong>After Momentum</strong>
  <br><br>
  ${totalAfter.toFixed(2)}
  kg·m/s
  `;

  finalVelocity.innerHTML =
  `
  <strong>Final Velocity</strong>

  <br><br>

  Vehicle 1:
  ${v1.velocity.toFixed(2)} m/s

  <br><br>

  Vehicle 2:
  ${v2.velocity.toFixed(2)} m/s
  `;

  impactForce.innerHTML =
  `
  <strong>Collision Time</strong>

  <br><br>

  ${collisionTime.toFixed(3)} s
  `;

  damageLevel.innerHTML =
  `
  <strong>Damage Analysis</strong>

  <br><br>

  ${damage}

  <br><br>

  ${severity}

  <br><br>

  Impact Speed:
  ${impactSpeed.toFixed(1)} m/s

  <br><br>

  Combined Mass:
  ${(v1.mass + v2.mass).toFixed(0)} kg

  <br><br>

  ${reason}
  `;
}

// =========================
// CAMERA SHAKE
// =========================

function cameraShake(){

  if(shake > 0){

    const dx =
    (Math.random()-0.5)*shake;

    const dy =
    (Math.random()-0.5)*shake;

    ctx.translate(dx,dy);

    shake *= 0.9;
  }
}

// =========================
// UPDATE
// =========================

function update(){

  ctx.save();

  cameraShake();

  drawScene();

  ctx.restore();

  if(!collision){

    v1.x +=
    v1.velocity * 0.25;

    v2.x +=
    v2.velocity * 0.25;

    if(
      v1.x + v1.width >=
      v2.x
    ){

      collision = true;

      handleCollision();
    }
  }

  animationId =
  requestAnimationFrame(update);
}

// =========================
// BUTTONS
// =========================

threeDBtn.onclick = ()=>{

  is3D = !is3D;

  if(is3D){

    threeDBtn.innerText =
    "2D MODE";

  }else{

    threeDBtn.innerText =
    "3D MODE";
  }

  drawScene();
};

startBtn.onclick = ()=>{

  cancelAnimationFrame(
    animationId
  );

  resetSimulation();

  update();
};

resetBtn.onclick = ()=>{

  cancelAnimationFrame(
    animationId
  );

  resetSimulation();

  beforeMomentum.innerHTML = "";
  afterMomentum.innerHTML = "";
  finalVelocity.innerHTML = "";
  impactForce.innerHTML = "";
  damageLevel.innerHTML = "";
};

function update3DButton(){

if(mode === "rocket"){

threeDBtn.style.display = "none";

}
else{

threeDBtn.style.display = "block";

}

}

// CAR MODE

carModeBtn.onclick = ()=>{

mode = "car";

update3DButton();

resetSimulation();

};

// ROCKET MODE

rocketModeBtn.onclick = ()=>{

mode = "rocket";

update3DButton();

resetSimulation();

};

// RUN ON START

update3DButton();

// =========================
// CINEMATIC INTRO
// =========================

const intro =
document.createElement("div");

intro.style.position = "fixed";
intro.style.inset = "0";

intro.style.background =
"radial-gradient(circle,#07152b,#020617)";

intro.style.display = "flex";

intro.style.flexDirection = "column";

intro.style.alignItems = "center";

intro.style.justifyContent = "center";

intro.style.zIndex = "999999";

intro.style.fontFamily = "Arial";

intro.style.overflow = "hidden";

intro.innerHTML = `

<h1 id="introTitle">

IMPACT.X

</h1>

<p id="introSub">

AI Physics Collision Simulator

</p>

<p id="introDesc">

Powered by Conservation of Momentum

<br><br>

UAE Future Physics Initiative

</p>

<div id="loadingBox">

<div id="loadingBar"></div>

</div>

<p id="loadingText">

Initializing Quantum Physics Engine...

</p>

`;

document.body.appendChild(
intro
);

// =========================
// INTRO STYLES
// =========================

const style =
document.createElement("style");

style.innerHTML = `

#introTitle{

font-size:110px;

font-weight:bold;

letter-spacing:8px;

color:#38bdf8;

text-shadow:

0 0 20px #38bdf8,
0 0 50px #38bdf8,
0 0 90px #38bdf8;

animation:
pulseGlow 2s infinite alternate;

margin-bottom:20px;
}

#introSub{

font-size:28px;

color:white;

opacity:0.9;

margin-bottom:20px;

letter-spacing:2px;
}

#introDesc{

font-size:18px;

color:#94a3b8;

text-align:center;

line-height:1.8;

margin-bottom:40px;
}

#loadingBox{

width:420px;

height:16px;

background:
rgba(255,255,255,0.08);

border-radius:30px;

overflow:hidden;
}

#loadingBar{

width:0%;

height:100%;

background:
linear-gradient(
90deg,
#0ea5e9,
#38bdf8,
#7dd3fc
);

animation:
loadBar 4s forwards;
}

#loadingText{

margin-top:25px;

font-size:16px;

color:#cbd5e1;

animation:
blink 1s infinite;
}

@keyframes loadBar{

from{
width:0%;
}

to{
width:100%;
}
}

@keyframes pulseGlow{

from{

transform:scale(1);
}

to{

transform:scale(1.03);
}
}

@keyframes blink{

0%{
opacity:0.4;
}

50%{
opacity:1;
}

100%{
opacity:0.4;
}
}

`;

document.head.appendChild(
style
);

// =========================
// REMOVE INTRO
// =========================

setTimeout(()=>{

intro.style.transition =
"2s";

intro.style.opacity = "0";

intro.style.transform =
"scale(1.05)";

setTimeout(()=>{

intro.remove();

},2000);

},5000);

// =========================
// START
// =========================

resetSimulation();

// =========================
// FUN INTERACTIVE SYSTEM
// =========================

// CLICK EXPLOSIONS

canvas.addEventListener("click",(e)=>{

  const rect =
  canvas.getBoundingClientRect();

  const x =
  e.clientX - rect.left;

  const y =
  e.clientY - rect.top;

  createParticles(
    x,
    y,
    60
  );

  flash = 8;
});

// =========================
// METEORS
// =========================

let meteors = [];

function spawnMeteor(){

  meteors.push({

    x:
    Math.random()*canvas.width,

    y:-100,

    size:
    Math.random()*4 + 2,

    speed:
    Math.random()*8 + 5
  });
}

setInterval(spawnMeteor,1800);

function drawMeteors(){

  meteors.forEach(m=>{

    ctx.strokeStyle =
    "rgba(125,211,252,0.8)";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(
      m.x,
      m.y
    );

    ctx.lineTo(
      m.x - 40,
      m.y - 40
    );

    ctx.stroke();

    m.y += m.speed;

    m.x += m.speed * 0.4;
  });

  meteors =
  meteors.filter(
    m=>m.y < canvas.height + 100
  );
}

// =========================
// BOOST MODE
// =========================

let boost = false;

document.addEventListener(
"keydown",
(e)=>{

  if(e.key === "b"){

    boost = true;
  }
});

document.addEventListener(
"keyup",
(e)=>{

  if(e.key === "b"){

    boost = false;
  }
});

// =========================
// OVERRIDE UPDATE
// =========================

const oldUpdate = update;

update = function(){

  ctx.save();

  cameraShake();

  drawScene();

  drawMeteors();

  ctx.restore();

  // BOOST EFFECT

  let speedMultiplier = 1;

  if(boost){

    speedMultiplier = 2;

    ctx.fillStyle =
    "rgba(56,189,248,0.08)";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    ctx.fillStyle =
    "white";

    ctx.font =
    "28px Arial";

    ctx.fillText(
      "BOOST MODE",
      canvas.width/2 - 90,
      50
    );
  }

  if(!collision){

    v1.x +=
    v1.velocity *
    0.25 *
    speedMultiplier;

    v2.x +=
    v2.velocity *
    0.25 *
    speedMultiplier;

    if(
      v1.x + v1.width >=
      v2.x
    ){

      collision = true;

      handleCollision();
    }
  }

  animationId =
  requestAnimationFrame(update);
};

// =========================
// CINEMATIC CAMERA SYSTEM
// =========================

let cinematicZoom = 1;

let slowMotion = false;

let shockwaves = [];

// =========================
// SHOCKWAVE
// =========================

function createShockwave(x,y){

  shockwaves.push({

    x:x,

    y:y,

    radius:20,

    alpha:1
  });
}

function drawShockwaves(){

  shockwaves.forEach(s=>{

    ctx.strokeStyle =
    `rgba(255,255,255,${
      s.alpha
    })`;

    ctx.lineWidth = 8;

    ctx.beginPath();

    ctx.arc(
      s.x,
      s.y,
      s.radius,
      0,
      Math.PI*2
    );

    ctx.stroke();

    s.radius += 12;

    s.alpha -= 0.02;
  });

  shockwaves =
  shockwaves.filter(
    s=>s.alpha > 0
  );
}

// =========================
// OVERRIDE DRAWSCENE
// =========================

const originalDraw =
drawScene;

drawScene = function(){

  ctx.save();

  // CAMERA ZOOM

  ctx.translate(
    canvas.width/2,
    canvas.height/2
  );

  ctx.scale(
    cinematicZoom,
    cinematicZoom
  );

  ctx.translate(
    -canvas.width/2,
    -canvas.height/2
  );

  originalDraw();

  drawShockwaves();

  ctx.restore();

  // CINEMATIC BARS

  ctx.fillStyle = "black";

  ctx.fillRect(
    0,
    0,
    canvas.width,
    45
  );

  ctx.fillRect(
    0,
    canvas.height - 45,
    canvas.width,
    45
  );
};

// =========================
// OVERRIDE COLLISION
// =========================

const originalCollision =
handleCollision;

handleCollision = function(){

  // SLOW MOTION

  slowMotion = true;

  cinematicZoom = 1.08;

  setTimeout(()=>{

    slowMotion = false;

    cinematicZoom = 1;

  },2000);

  // SHOCKWAVE

  createShockwave(
    (v1.x + v2.x)/2,
    v1.y + 40
  );

  // MASSIVE SHAKE

  shake = 35;

  // EXTRA FLASH

  flash = 20;

  originalCollision();
};

// =========================
// OVERRIDE UPDATE
// =========================

const oldUpdateFunction =
update;

update = function(){

  ctx.save();

  cameraShake();

  drawScene();

  ctx.restore();

  let speed = 0.25;

  // SLOW MOTION ACTIVE

  if(slowMotion){

    speed = 0.05;

    ctx.fillStyle =
    "rgba(255,255,255,0.04)";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    ctx.fillStyle =
    "white";

    ctx.font =
    "26px Arial";

    ctx.fillText(
      "SLOW MOTION",
      canvas.width/2 - 90,
      80
    );
  }

  if(!collision){

    v1.x +=
    v1.velocity * speed;

    v2.x +=
    v2.velocity * speed;

    if(
      v1.x + v1.width >=
      v2.x
    ){

      collision = true;

      handleCollision();
    }
  }

  animationId =
  requestAnimationFrame(update);
};

// =========================
// LIVE ANALYTICS PANEL
// =========================

const analytics =
document.createElement("div");

analytics.id = "analytics";

analytics.style.position =
"fixed";

analytics.style.top =
"20px";

analytics.style.right =
"20px";

analytics.style.width =
"260px";

analytics.style.padding =
"20px";

analytics.style.borderRadius =
"22px";

analytics.style.background =
"rgba(15,23,42,0.65)";

analytics.style.backdropFilter =
"blur(18px)";

analytics.style.border =
"1px solid rgba(255,255,255,0.08)";

analytics.style.color =
"white";

analytics.style.fontFamily =
"Arial";

analytics.style.zIndex =
"99999";

analytics.style.boxShadow =
"0 0 30px rgba(56,189,248,0.15)";

document.body.appendChild(
analytics
);

// =========================
// ANALYTICS UPDATE
// =========================

function updateAnalytics(){

const totalMomentum =
(v1.mass * v1.velocity)
+
(v2.mass * v2.velocity);

const kineticEnergy =
(
0.5 * v1.mass *
(v1.velocity*v1.velocity)
)
+
(
0.5 * v2.mass *
(v2.velocity*v2.velocity)
);

const centerMass =
(
(v1.mass*v1.x)
+
(v2.mass*v2.x)
)
/
(v1.mass+v2.mass);

let risk =
"LOW";

if(kineticEnergy > 200000){

risk = "MEDIUM";
}

if(kineticEnergy > 700000){

risk = "HIGH";
}

if(kineticEnergy > 1200000){

risk = "EXTREME";
}

analytics.innerHTML = `

<div style="
font-size:24px;
margin-bottom:18px;
font-weight:bold;
color:#7dd3fc;
">

LIVE ANALYTICS

</div>

<div style="
margin-bottom:16px;
padding:12px;
border-radius:14px;
background:rgba(255,255,255,0.04);
">

Total Momentum

<br><br>

${totalMomentum.toFixed(2)}
kg·m/s

</div>

<div style="
margin-bottom:16px;
padding:12px;
border-radius:14px;
background:rgba(255,255,255,0.04);
">

Kinetic Energy

<br><br>

${Math.floor(kineticEnergy)}
J

</div>

<div style="
margin-bottom:16px;
padding:12px;
border-radius:14px;
background:rgba(255,255,255,0.04);
">

Center of Mass

<br><br>

${centerMass.toFixed(1)}

</div>

<div style="
padding:12px;
border-radius:14px;
background:rgba(255,255,255,0.04);
">

Collision Risk

<br><br>

${risk}

</div>
`;
}

// =========================
// OVERRIDE UPDATE
// =========================

const previousUpdate =
update;

update = function(){

updateAnalytics();

previousUpdate();
};
// =========================
// LIVE GRAPH SYSTEM
// =========================

const graphCanvas =
document.createElement("canvas");

graphCanvas.id = "graphCanvas";

graphCanvas.width = 320;

graphCanvas.height = 180;

graphCanvas.style.position =
"fixed";

graphCanvas.style.bottom =
"20px";

graphCanvas.style.right =
"20px";

graphCanvas.style.background =
"rgba(15,23,42,0.7)";

graphCanvas.style.backdropFilter =
"blur(18px)";

graphCanvas.style.borderRadius =
"20px";

graphCanvas.style.border =
"1px solid rgba(255,255,255,0.08)";

graphCanvas.style.zIndex =
"99999";

graphCanvas.style.boxShadow =
"0 0 30px rgba(56,189,248,0.15)";

document.body.appendChild(
graphCanvas
);

const gtx =
graphCanvas.getContext("2d");

// =========================
// GRAPH DATA
// =========================

let velocityHistory1 = [];

let velocityHistory2 = [];

// =========================
// DRAW GRAPH
// =========================

function drawGraph(){

gtx.clearRect(
0,
0,
graphCanvas.width,
graphCanvas.height
);

// BACKGROUND

gtx.fillStyle =
"rgba(15,23,42,0.95)";

gtx.fillRect(
0,
0,
graphCanvas.width,
graphCanvas.height
);

// TITLE

gtx.fillStyle =
"white";

gtx.font =
"18px Arial";

gtx.fillText(
"Velocity Analysis",
20,
28
);

// GRID

gtx.strokeStyle =
"rgba(255,255,255,0.08)";

for(let i=0;i<6;i++){

gtx.beginPath();

gtx.moveTo(
0,
i*30
);

gtx.lineTo(
320,
i*30
);

gtx.stroke();
}

// VEHICLE 1 GRAPH

gtx.beginPath();

gtx.strokeStyle =
"#38bdf8";

gtx.lineWidth = 3;

velocityHistory1.forEach((v,i)=>{

const x = i * 4;

const y =
150 - v * 2;

if(i===0){

gtx.moveTo(x,y);

}else{

gtx.lineTo(x,y);
}
});

gtx.stroke();

// VEHICLE 2 GRAPH

gtx.beginPath();

gtx.strokeStyle =
"#ef4444";

gtx.lineWidth = 3;

velocityHistory2.forEach((v,i)=>{

const x = i * 4;

const y =
150 - v * 2;

if(i===0){

gtx.moveTo(x,y);

}else{

gtx.lineTo(x,y);
}
});

gtx.stroke();

// LABELS

gtx.fillStyle =
"#38bdf8";

gtx.fillText(
"Vehicle 1",
20,
165
);

gtx.fillStyle =
"#ef4444";

gtx.fillText(
"Vehicle 2",
140,
165
);
}

// =========================
// OVERRIDE UPDATE
// =========================

const previousPhysicsUpdate =
update;

update = function(){

// SAVE VELOCITIES

if(
velocityHistory1.length > 70
){

velocityHistory1.shift();

velocityHistory2.shift();
}

velocityHistory1.push(
v1.velocity
);

velocityHistory2.push(
v2.velocity
);

// DRAW GRAPH

drawGraph();

// NORMAL UPDATE

previousPhysicsUpdate();
};

// =========================
// OPEN ACADEMY MODE
// =========================

const academyBtn =
document.getElementById(
"academyBtn"
);

academyBtn.onclick = ()=>{

window.location.href =
"academy.html";
};


// =========================
// FUN LAB BUTTON
// =========================

const funLabBtn =
document.getElementById(
"funLabBtn"
);

funLabBtn.onclick = ()=>{

window.location.href =
"funlab.html";

};