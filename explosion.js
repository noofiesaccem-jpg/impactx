const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// =========================
// VARIABLES
// =========================

let bombs = [];
let particles = [];

let score = 0;
let lives = 5;
let time = 90;

let spawnSpeed = 1800;

// =========================
// BACK BUTTON
// =========================

const backBtn =
document.createElement("button");

backBtn.innerText = "BACK";

backBtn.style.position = "fixed";
backBtn.style.top = "20px";
backBtn.style.right = "20px";

backBtn.style.padding =
"14px 22px";

backBtn.style.fontSize =
"20px";

backBtn.style.border = "none";

backBtn.style.borderRadius =
"14px";

backBtn.style.background =
"#38bdf8";

backBtn.style.color = "white";

backBtn.style.cursor = "pointer";

backBtn.style.zIndex = "9999";

document.body.appendChild(
backBtn
);

backBtn.onclick = ()=>{

window.location.href =
"funlab.html";

};

// =========================
// SPAWN BOMBS
// =========================

function spawnBomb(){

bombs.push({

x:
Math.random() *
(canvas.width - 200)
+ 100,

y:
Math.random() *
(canvas.height - 300)
+ 150,

radius:
Math.max(
30,
60 - score*0.8
),

timer:
Math.max(
80,
300 - score*4
),

pulse:0

});

}

// =========================
// HARDER OVER TIME
// =========================

function gameSpawner(){

spawnBomb();

if(spawnSpeed > 500){

spawnSpeed -= 80;

}

setTimeout(
gameSpawner,
spawnSpeed
);

}

gameSpawner();

// =========================
// EXPLOSIONS
// =========================

function createExplosion(x,y){

for(let i=0;i<50;i++){

particles.push({

x:x,
y:y,

dx:
(Math.random()-0.5)*10,

dy:
(Math.random()-0.5)*10,

size:
Math.random()*7 + 3,

life:100

});

}

}

// =========================
// CLICK
// =========================

canvas.addEventListener(
"click",
(e)=>{

const rect =
canvas.getBoundingClientRect();

const mx =
e.clientX - rect.left;

const my =
e.clientY - rect.top;

bombs.forEach((b,index)=>{

const dist =
Math.hypot(
mx-b.x,
my-b.y
);

if(dist < b.radius){

createExplosion(
b.x,
b.y
);

bombs.splice(index,1);

score++;

}

});

});

// =========================
// GAME TIMER
// =========================

setInterval(()=>{

time--;

if(time <= 0){

alert(
"TIME UP!\nScore: "
+ score
);

location.reload();

}

},1000);

// =========================
// MAIN LOOP
// =========================

function animate(){

ctx.fillStyle =
"rgba(0,0,0,0.2)";

ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);

// =========================
// TITLE
// =========================

ctx.fillStyle =
"white";

ctx.font =
"50px Arial";

ctx.fillText(
"EXPLOSION RUSH",
40,
70
);

// =========================
// UI
// =========================

ctx.font =
"30px Arial";

ctx.fillText(
"Score: " + score,
40,
130
);

ctx.fillText(
"Time: " + time,
40,
180
);

ctx.fillText(
"Lives: " + lives,
40,
230
);

// =========================
// BOMBS
// =========================

bombs.forEach((b,index)=>{

b.timer--;

b.pulse += 0.08;

// BOMB BODY

ctx.beginPath();

ctx.arc(
b.x,
b.y,
b.radius +
Math.sin(b.pulse)*5,
0,
Math.PI*2
);

ctx.fillStyle =
"#ff3333";

ctx.shadowBlur = 30;

ctx.shadowColor =
"red";

ctx.fill();

// EMOJI

ctx.font =
`${b.radius}px Arial`;

ctx.fillText(
"💣",
b.x - b.radius/2,
b.y + b.radius/3
);

// TIMER BAR BG

ctx.fillStyle =
"rgba(255,255,255,0.2)";

ctx.fillRect(
b.x - 50,
b.y + b.radius + 20,
100,
10
);

// TIMER BAR

ctx.fillStyle =
"yellow";

ctx.fillRect(
b.x - 50,
b.y + b.radius + 20,
(b.timer /
Math.max(
80,
300 - score*4
))*100,
10
);

// MISSED

if(b.timer <= 0){

createExplosion(
b.x,
b.y
);

bombs.splice(index,1);

lives--;

if(lives <= 0){

alert(
"GAME OVER\nScore: "
+ score
);

location.reload();

}

}

});

// =========================
// PARTICLES
// =========================

particles.forEach((p,index)=>{

ctx.beginPath();

ctx.arc(
p.x,
p.y,
p.size,
0,
Math.PI*2
);

ctx.fillStyle =
`rgba(
255,
140,
0,
${p.life/100}
)`;

ctx.shadowBlur = 20;

ctx.shadowColor =
"orange";

ctx.fill();

p.x += p.dx;

p.y += p.dy;

p.life -= 3;

});

particles =
particles.filter(
p=>p.life>0
);

requestAnimationFrame(
animate
);

}

animate();