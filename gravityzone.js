const canvas =
document.getElementById("canvas");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

// UI

const scoreText =
document.getElementById("score");

const levelText =
document.getElementById("level");

// GAME

let score = 0;

let level = 1;

let keys = {};

let stars = [];

let planets = [];

let orbs = [];

// =========================
// STARS
// =========================

for(let i=0;i<220;i++){

stars.push({

x:
Math.random()*canvas.width,

y:
Math.random()*canvas.height,

size:
Math.random()*2
});
}

// =========================
// PLAYER
// =========================

const player = {

x:
canvas.width/2,

y:
canvas.height/2,

vx:0,

vy:0,

size:22
};

// =========================
// INPUT
// =========================

document.addEventListener(
"keydown",
e=>{

keys[e.key.toLowerCase()] = true;
});

document.addEventListener(
"keyup",
e=>{

keys[e.key.toLowerCase()] = false;
});

// =========================
// PLANETS
// =========================

function spawnPlanet(){

planets.push({

x:
Math.random()*
(canvas.width-300)+150,

y:
Math.random()*
(canvas.height-300)+150,

radius:
60 + Math.random()*40,

gravity:
0.12 + level*0.02
});
}

// =========================
// ORBS
// =========================

function spawnOrb(){

orbs.push({

x:
Math.random()*
(canvas.width-100)+50,

y:
Math.random()*
(canvas.height-100)+50,

size:12
});
}

// =========================
// START
// =========================

for(let i=0;i<2;i++){

spawnPlanet();
}

for(let i=0;i<5;i++){

spawnOrb();
}

// =========================
// DRAW LOOP
// =========================

function draw(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

// =========================
// STARS
// =========================

stars.forEach(s=>{

ctx.fillStyle =
"white";

ctx.beginPath();

ctx.arc(
s.x,
s.y,
s.size,
0,
Math.PI*2
);

ctx.fill();
});

// =========================
// CONTROLS
// =========================

if(keys["w"]) player.vy -= 0.4;

if(keys["s"]) player.vy += 0.4;

if(keys["a"]) player.vx -= 0.4;

if(keys["d"]) player.vx += 0.4;

// =========================
// GRAVITY
// =========================

planets.forEach(p=>{

const dx =
p.x - player.x;

const dy =
p.y - player.y;

const dist =
Math.sqrt(dx*dx + dy*dy);

const force =
p.gravity / dist;

player.vx += dx * force;

player.vy += dy * force;

// =========================
// COLLISION
// =========================

if(dist < p.radius){

alert(
"YOU CRASHED 🌍\n\nScore: "
+ score
);

location.reload();
}

// =========================
// PLANET
// =========================

const glow =
ctx.createRadialGradient(
p.x,
p.y,
10,
p.x,
p.y,
p.radius
);

glow.addColorStop(
0,
"#7dd3fc"
);

glow.addColorStop(
1,
"#0ea5e9"
);

ctx.fillStyle =
glow;

ctx.shadowBlur = 40;

ctx.shadowColor =
"#38bdf8";

ctx.beginPath();

ctx.arc(
p.x,
p.y,
p.radius,
0,
Math.PI*2
);

ctx.fill();

ctx.shadowBlur = 0;
});

// =========================
// MOVE PLAYER
// =========================

player.x += player.vx;

player.y += player.vy;

// =========================
// FRICTION
// =========================

player.vx *= 0.99;

player.vy *= 0.99;

// =========================
// ROCKET
// =========================

ctx.save();

ctx.translate(
player.x,
player.y
);

// ROTATION

const angle =
Math.atan2(
player.vy,
player.vx
);

ctx.rotate(angle);

// FIRE

const fireGradient =
ctx.createLinearGradient(
-50,
0,
0,
0
);

fireGradient.addColorStop(
0,
"rgba(255,120,0,0)"
);

fireGradient.addColorStop(
0.4,
"#ff6600"
);

fireGradient.addColorStop(
1,
"#fff7cc"
);

ctx.fillStyle =
fireGradient;

ctx.beginPath();

ctx.moveTo(-25,-10);

ctx.lineTo(-60,0);

ctx.lineTo(-25,10);

ctx.closePath();

ctx.fill();

// ROCKET BODY

const rocketGradient =
ctx.createLinearGradient(
-25,
0,
30,
0
);

rocketGradient.addColorStop(
0,
"#ef4444"
);

rocketGradient.addColorStop(
1,
"#991b1b"
);

ctx.fillStyle =
rocketGradient;

ctx.beginPath();

ctx.moveTo(35,0);

ctx.lineTo(-10,-18);

ctx.lineTo(-25,-12);

ctx.lineTo(-25,12);

ctx.lineTo(-10,18);

ctx.closePath();

ctx.fill();

// WINDOW

ctx.fillStyle =
"#7dd3fc";

ctx.beginPath();

ctx.arc(
5,
0,
6,
0,
Math.PI*2
);

ctx.fill();

// TOP FIN

ctx.fillStyle =
"#b91c1c";

ctx.beginPath();

ctx.moveTo(-10,-10);

ctx.lineTo(-28,-25);

ctx.lineTo(-18,-8);

ctx.closePath();

ctx.fill();

// BOTTOM FIN

ctx.beginPath();

ctx.moveTo(-10,10);

ctx.lineTo(-28,25);

ctx.lineTo(-18,8);

ctx.closePath();

ctx.fill();

ctx.restore();

// =========================
// ORBS
// =========================

orbs.forEach((o,index)=>{

ctx.fillStyle =
"#fde047";

ctx.shadowBlur = 25;

ctx.shadowColor =
"#fde047";

ctx.beginPath();

ctx.arc(
o.x,
o.y,
o.size,
0,
Math.PI*2
);

ctx.fill();

ctx.shadowBlur = 0;

// COLLECT

const dx =
o.x - player.x;

const dy =
o.y - player.y;

const dist =
Math.sqrt(dx*dx + dy*dy);

if(dist < 30){

orbs.splice(index,1);

score += 10;

scoreText.innerText =
score;

// NEXT LEVEL

if(orbs.length <= 0){

level++;

levelText.innerText =
level;

spawnPlanet();

for(let i=0;i<5+level;i++){

spawnOrb();
}
}
}
});

// =========================
// OUT OF BOUNDS
// =========================

if(
player.x < -100
||
player.x > canvas.width+100
||
player.y < -100
||
player.y > canvas.height+100
){

alert(
"LOST IN SPACE 🚀\n\nScore: "
+ score
);

location.reload();
}

requestAnimationFrame(draw);
}

draw();