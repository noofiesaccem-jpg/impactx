// =========================
// IMPACT.X ACADEMY
// =========================

console.log(
"IMPACT.X Academy Loaded"
);

// =========================
// GAME DATA
// =========================

let xp = 0;

let streak = 0;

let questionNumber = 1;

let currentAnswer = 0;

// =========================
// PLAYER NAME SYSTEM
// =========================

let playerName =
localStorage.getItem(
"impactPlayerName"
);

if(!playerName){

playerName =
prompt(
"Enter Your Name"
);

if(
!playerName ||
playerName.trim() === ""
){

playerName =
"Player";
}

localStorage.setItem(
"impactPlayerName",
playerName
);
}

// =========================
// RANDOM NUMBER
// =========================

function randomNumber(min,max){

return Math.floor(

Math.random() *
(max - min + 1)

) + min;
}

// =========================
// GENERATE QUESTION
// =========================

function generateQuestion(){

// RANDOM VALUES

const m1 =
randomNumber(500,1500);

const v1 =
randomNumber(1,10);

const m2 =
randomNumber(500,1500);

const v2 =
-randomNumber(1,10);

// RANDOM QUESTION TYPE

const type =
randomNumber(1,4);

// =========================
// TYPE 1
// FINAL VELOCITY
// =========================

if(type === 1){

const vf =
(
(m1 * v1)
+
(m2 * v2)
)
/
(m1 + m2);

currentAnswer =
Number(vf.toFixed(2));

document.getElementById(
"question"
).innerText = `

QUESTION #${questionNumber}

Vehicle 1
Mass = ${m1}kg
Velocity = ${v1}m/s

Vehicle 2
Mass = ${m2}kg
Velocity = ${v2}m/s

Find the FINAL VELOCITY.
`;
}

// =========================
// TYPE 2
// MOMENTUM
// =========================

if(type === 2){

const momentum =
m1 * v1;

currentAnswer =
Number(momentum.toFixed(2));

document.getElementById(
"question"
).innerText = `

QUESTION #${questionNumber}

Vehicle 1
Mass = ${m1}kg
Velocity = ${v1}m/s

Find Vehicle 1 MOMENTUM.
`;
}

// =========================
// TYPE 3
// TOTAL MOMENTUM
// =========================

if(type === 3){

const totalMomentum =
(m1 * v1)
+
(m2 * v2);

currentAnswer =
Number(totalMomentum.toFixed(2));

document.getElementById(
"question"
).innerText = `

QUESTION #${questionNumber}

Vehicle 1
Mass = ${m1}kg
Velocity = ${v1}m/s

Vehicle 2
Mass = ${m2}kg
Velocity = ${v2}m/s

Find TOTAL MOMENTUM.
`;
}

// =========================
// TYPE 4
// FIND MASS
// =========================

if(type === 4){

const momentum =
m1 * v1;

currentAnswer =
Number(m1.toFixed(2));

document.getElementById(
"question"
).innerText = `

QUESTION #${questionNumber}

Momentum = ${momentum}

Velocity = ${v1}m/s

Find the MASS.
`;
}

}

// =========================
// START GAME
// =========================

generateQuestion();

updateStats();

// =========================
// SUBMIT ANSWER
// =========================

function submitAnswer(){

// PLAYER ANSWER

const playerAnswer =
Number(
document.getElementById(
"answerInput"
).value
);

// RESULT

const result =
document.getElementById(
"result"
);

// CHECK

if(

Math.abs(
playerAnswer - currentAnswer
) < 0.2

){

// CORRECT

result.innerText =
"✅ Correct Answer";

result.style.color =
"#22c55e";

// XP

xp += 10;

// STREAK

streak++;

// NEXT QUESTION

questionNumber++;

setTimeout(()=>{

generateQuestion();

result.innerText = "";

document.getElementById(
"answerInput"
).value = "";

},1500);

}else{

// WRONG

result.innerText =
"❌ Wrong Answer";

result.style.color =
"#ef4444";

// RESET STREAK

streak = 0;
}

// UPDATE

updateStats();

}

// =========================
// UPDATE STATS
// =========================

function updateStats(){

document.getElementById(
"xp"
).innerText =
`XP: ${xp}`;

document.getElementById(
"streak"
).innerText =
`Streak: ${streak}`;

}

// =========================
// BACK BUTTON
// =========================

document.getElementById(
"backBtn"
).onclick = ()=>{

window.location.href =
"index.html";

};

// =========================
// ENTER KEY SUPPORT
// =========================

document.getElementById(
"answerInput"
).addEventListener(
"keydown",
function(event){

if(event.key === "Enter"){

submitAnswer();

}

}
);

// =========================
// HINT + LEADERBOARD SYSTEM
// =========================

window.addEventListener(
"DOMContentLoaded",
()=>{

// HINT

const hintBtn =
document.querySelector(
"#hintBtn"
);

const hintBox =
document.querySelector(
"#hintBox"
);

// LEADERBOARD

const leaderboardBtn =
document.querySelector(
"#leaderboardBtn"
);

const leaderboardBox =
document.querySelector(
"#leaderboardBox"
);

// =========================
// HINT BUTTON
// =========================

if(hintBtn){

hintBtn.onclick = ()=>{

hintBox.style.display =
"block";

let hint =
"Use momentum formulas carefully.";

const questionText =
document.getElementById(
"question"
).innerText;

// FINAL VELOCITY

if(
questionText.includes(
"FINAL VELOCITY"
)
){

hint =
"Add BOTH momentums then divide by TOTAL mass.";
}

// TOTAL MOMENTUM

else if(
questionText.includes(
"TOTAL MOMENTUM"
)
){

hint =
"Add momentum from BOTH vehicles.";
}

// MOMENTUM

else if(
questionText.includes(
"MOMENTUM"
)
){

hint =
"Momentum = Mass × Velocity";
}

// MASS

else if(
questionText.includes(
"MASS"
)
){

hint =
"Mass = Momentum ÷ Velocity";
}

hintBox.innerHTML =
`
<h3 style="color:#38bdf8;">
💡 Physics Hint
</h3>

<br>

${hint}
`;
};
}

// =========================
// LEADERBOARD BUTTON
// =========================

if(leaderboardBtn){

leaderboardBtn.onclick = ()=>{

leaderboardBox.style.display =
"block";

leaderboardBox.innerHTML =
`
<h3 style="color:#38bdf8;">
🏆 Academy Leaderboard
</h3>

<br>

1. ${playerName} — ${xp} XP

<br><br>

2. Physics Master — 120 XP

<br><br>

3. Momentum King — 90 XP

<br><br>

4. UAE Scientist — 70 XP
`;
};
}

});