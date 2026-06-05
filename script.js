const habitBody = document.getElementById("habitBody");
const daysContainer = document.getElementById("daysContainer");
const weekStart = document.getElementById("weekStart");


// --------------------
// HABITS
// --------------------

for(let i=1;i<=10;i++){

let row=document.createElement("tr");

let html=`<td contenteditable="true">Habit ${i}</td>`;

for(let j=0;j<7;j++){

html+=`
<td>
<input type="checkbox">
</td>
`;

}

html+=`<td>0%</td>`;

row.innerHTML=html;

habitBody.appendChild(row);

}


// --------------------
// DAYS
// --------------------

const dayNames=[
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday",
"Sunday"
];

for(let day=0;day<7;day++){

const card=document.createElement("div");

card.className="day-card";

let tasks="";

for(let i=1;i<=10;i++){

tasks+=`
<div class="task-row">

<input
type="text"
placeholder="">

<input type="checkbox">

</div>
`;

}

card.innerHTML=`

<div class="day-title">
${dayNames[day]}
</div>

<div class="day-date">
Date
</div>

<div class="day-progress">
0%
</div>

<div class="task-header">
Tasks
</div>

${tasks}

<div class="task-footer">

<div style="margin-bottom:8px;">
Done : 0
</div>

<div style="margin-bottom:8px;">
Left : 10
</div>

<div class="progress-bar">
<div class="progress-fill"></div>
</div>

</div>

`;

daysContainer.appendChild(card);

}


// --------------------
// DATE SYNC
// --------------------

function formatDate(date){

let day=String(date.getDate()).padStart(2,"0");
let month=String(date.getMonth()+1).padStart(2,"0");
let year=date.getFullYear();

return `${day}.${month}.${year}`;
}


function updateWeekDates(){

if(!weekStart.value) return;

localStorage.setItem(
"weekStart",
weekStart.value
);

const startDate=new Date(weekStart.value);

const dateBoxes=
document.querySelectorAll(".day-date");

dateBoxes.forEach((box,index)=>{

const currentDate=
new Date(startDate);

currentDate.setDate(
startDate.getDate()+index
);

box.textContent=
formatDate(currentDate);

});

}


weekStart.addEventListener(
"change",
updateWeekDates
);


// restore saved week

const savedWeek=
localStorage.getItem("weekStart");

if(savedWeek){

weekStart.value=savedWeek;

updateWeekDates();

}

document.querySelectorAll(".day-card").forEach(card=>{

const checkboxes=
card.querySelectorAll(
'.task-row input[type="checkbox"]'
);

const taskInputs=
card.querySelectorAll(
'.task-row input[type="text"]'
);

const progressCircle=
card.querySelector(".day-progress");

const footer=
card.querySelector(".task-footer");

const progressFill=
card.querySelector(".progress-fill");

checkboxes.forEach(box=>{

box.addEventListener(
"change",
updateDay
);

});

taskInputs.forEach(input=>{

input.addEventListener(
"input",
updateDay
);

});

function updateDay(){

let done=0;
let total=0;

const rows=
card.querySelectorAll(".task-row");

rows.forEach(row=>{

const text=
row.querySelector(
'input[type="text"]'
).value.trim();

const checked=
row.querySelector(
'input[type="checkbox"]'
).checked;

if(text!==""){

total++;

if(checked){

done++;

}

}

});

let percent=
total===0
? 0
: Math.round(
(done/total)*100
);

progressCircle.textContent=
percent+"%";

footer.children[0].textContent=
"Done : "+done;

footer.children[1].textContent=
"Left : "+(total-done);

progressFill.style.width=
percent+"%";


updateWeeklyProgress();
updateWeeklyBars();

}

updateDay();

});





// ==========================
// HABIT TRACKER
// ==========================

document.querySelectorAll("#habitBody tr").forEach(row=>{

const checks=
row.querySelectorAll(
'input[type="checkbox"]'
);

const percentCell=
row.lastElementChild;

function updateHabit(){

let done=0;

checks.forEach(box=>{

if(box.checked) done++;

});

let percent=
Math.round(
(done/7)*100
);

if(percent===100){

percentCell.textContent="🏆";

}else{

percentCell.textContent=
percent+"%";

}

}

checks.forEach(box=>{

box.addEventListener(
"change",
updateHabit
);

});

updateHabit();

});


// ==========================
// WEEKLY DONUT
// ==========================

function updateWeeklyProgress(){

let total=0;
let done=0;

document
.querySelectorAll(".day-card")
.forEach(card=>{

card
.querySelectorAll(".task-row")
.forEach(row=>{

const text=
row.querySelector(
'input[type="text"]'
).value.trim();

const checked=
row.querySelector(
'input[type="checkbox"]'
).checked;

if(text!==""){

total++;

if(checked){

done++;

}

}

});

});

let percent=
total===0
? 0
: Math.round(
(done/total)*100
);

document.getElementById(
"overallPercent"
).textContent=
percent+"%";

updateWeeklyBars();

}

document.querySelectorAll(
'.task-row input[type="checkbox"]'
).forEach(box=>{

box.addEventListener(
"change",
updateWeeklyProgress
);

});

updateWeeklyProgress();





// ==========================
// WEEKLY BAR GRAPH
// ==========================

const weeklyChart =
document.getElementById("weeklyChart");

weeklyChart.innerHTML = "";

const labels = [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
];

for(let i=0;i<7;i++){

let wrapper =
document.createElement("div");

wrapper.className =
"bar-wrapper";

let bar =
document.createElement("div");

bar.className =
"bar";

let label =
document.createElement("div");

label.className =
"bar-label";

label.textContent =
labels[i];

wrapper.appendChild(bar);

wrapper.appendChild(label);

weeklyChart.appendChild(wrapper);

}

function updateWeeklyBars(){

const cards=
document.querySelectorAll(
".day-card"
);

const bars=
document.querySelectorAll(
".bar"
);

cards.forEach((card,index)=>{

let total=0;
let done=0;

const rows=
card.querySelectorAll(
".task-row"
);

rows.forEach(row=>{

const text=
row.querySelector(
'input[type="text"]'
).value.trim();

const checked=
row.querySelector(
'input[type="checkbox"]'
).checked;

if(text!==""){

total++;

if(checked){

done++;

}

}

});

let percent=
total===0
? 0
: (done/total)*100;

if(bars[index]){

bars[index].style.height =
Math.max(percent,5)+"%";

}
});

}


// ==========================
// AUTO SAVE
// ==========================

function savePlanner(){

const data={};

data.habitNames=[];

document.querySelectorAll(
'#habitBody tr td:first-child'
).forEach(cell=>{

data.habitNames.push(
cell.textContent
);

});

data.focus=
document.getElementById("focusInput")
?.value || "";

data.reward=
document.getElementById("rewardInput")
?.value || "";

data.affirmation=
document.getElementById("affirmationInput")
?.value || "";

data.taskChecks=[];

document
.querySelectorAll(
'.task-row input[type="checkbox"]'
)
.forEach(box=>{

data.taskChecks.push(
box.checked
);

});

data.taskTexts=[];

document
.querySelectorAll(
'.task-row input[type="text"]'
)
.forEach(input=>{

data.taskTexts.push(
input.value
);

});

data.habits=[];

document
.querySelectorAll(
'#habitBody input[type="checkbox"]'
)
.forEach(box=>{

data.habits.push(
box.checked
);

});

localStorage.setItem(
"plannerData",
JSON.stringify(data)
);

}


function loadPlanner(){

const raw=
localStorage.getItem(
"plannerData"
);

if(!raw) return;


const data=
JSON.parse(raw);

const habitNames=
document.querySelectorAll(
'#habitBody tr td:first-child'
);

habitNames.forEach(
(cell,index)=>{

if(
data.habitNames &&
data.habitNames[index]
){

cell.textContent=
data.habitNames[index];

}

});




if(data.focus){

document.getElementById(
"focusInput"
).value=data.focus;

}

if(data.reward){

document.getElementById(
"rewardInput"
).value=data.reward;

}

if(data.affirmation){

document.getElementById(
"affirmationInput"
).value=data.affirmation;

}

setTimeout(()=>{

const taskChecks=
document.querySelectorAll(
'.task-row input[type="checkbox"]'
);

taskChecks.forEach(
(box,index)=>{

if(
data.taskChecks &&
data.taskChecks[index]
){

box.checked=true;

}

}
);

const taskTexts=
document.querySelectorAll(
'.task-row input[type="text"]'
);

taskTexts.forEach(
(input,index)=>{

if(
data.taskTexts &&
data.taskTexts[index]
){

input.value=
data.taskTexts[index];

}

}
);

const habitChecks=
document.querySelectorAll(
'#habitBody input[type="checkbox"]'
);

habitChecks.forEach(
(box,index)=>{

if(
data.habits &&
data.habits[index]
){

box.checked=true;

}

}
);

document
.querySelectorAll(
'.task-row input[type="checkbox"]'
)
.forEach(box=>{

box.dispatchEvent(
new Event("change")
);

});

document
.querySelectorAll(
'#habitBody input[type="checkbox"]'
)
.forEach(box=>{

box.dispatchEvent(
new Event("change")
);

});

},100);

}

loadPlanner();


document.addEventListener(
"change",
savePlanner
);

document.addEventListener(
"input",
savePlanner
);



const profileName =
document.getElementById(
"profileName"
);

const savedName =
localStorage.getItem(
"profileName"
);

if(savedName){

profileName.value=
savedName;

}

profileName.addEventListener(
"input",
()=>{

localStorage.setItem(
"profileName",
profileName.value
);

});

const resetBtn=
document.getElementById(
"resetBtn"
);

const resetModal=
document.getElementById(
"resetModal"
);

const cancelReset=
document.getElementById(
"cancelReset"
);

const confirmReset=
document.getElementById(
"confirmReset"
);

resetBtn.addEventListener(
"click",
()=>{

resetModal.classList.add(
"show"
);

}
);

cancelReset.addEventListener(
"click",
()=>{

resetModal.classList.remove(
"show"
);

}
);

confirmReset.addEventListener(
"click",
()=>{



saveHistory();

localStorage.removeItem(
"plannerData"
);

localStorage.removeItem(
"weekStart"
);


location.reload();

}
);


const menuBtn=
document.getElementById(
"menuBtn"
);

const sidebar=
document.getElementById(
"sidebar"
);

menuBtn.addEventListener(
"click",
(e)=>{

e.stopPropagation();

sidebar.classList.toggle(
"open"
);

}
);

document.addEventListener(
"click",
(e)=>{

if(
!sidebar.contains(e.target)
&&
e.target!==menuBtn
){

sidebar.classList.remove(
"open"
);

}

}
);


const themeSelect =
document.getElementById(
"themeSelect"
);

const savedTheme =
localStorage.getItem(
"plannerTheme"
);

if(savedTheme){

applyTheme(savedTheme);

themeSelect.value=
savedTheme;

}

themeSelect.addEventListener(
"change",
()=>{

applyTheme(
themeSelect.value
);

localStorage.setItem(
"plannerTheme",
themeSelect.value
);

}
);

function applyTheme(theme){

const root =
document.documentElement;

switch(theme){

case "green":

root.style.setProperty("--bg","#edf3ea");
root.style.setProperty("--green","#a8c89f");
root.style.setProperty("--green-dark","#7da46f");
root.style.setProperty("--border","#d7e2d2");
root.style.setProperty("--text","#222222");
root.style.setProperty("--card","#ffffff");

break;

case "dark":

root.style.setProperty("--bg","#151515");
root.style.setProperty("--green","#2f5e36");
root.style.setProperty("--green-dark","#22472a");
root.style.setProperty("--border","#444");
root.style.setProperty("--text","#f5f5f5");
root.style.setProperty("--card", "#242424");
document.body.style.color="#f0f0f0";

break;

case "blue":

root.style.setProperty("--bg","#eef6ff");
root.style.setProperty("--green","#7eb5ff");
root.style.setProperty("--green-dark","#4d86d9");
root.style.setProperty("--border","#c8daf7");
root.style.setProperty("--text","#222222");
root.style.setProperty("--card","#ffffff");

break;

case "pink":

root.style.setProperty("--bg","#fff1f7");
root.style.setProperty("--green","#ff9dc9");
root.style.setProperty("--green-dark","#e56aa0");
root.style.setProperty("--border","#ffd1e4");
root.style.setProperty("--text","#222222");
root.style.setProperty("--card","#ffffff");

break;

case "lavender":

root.style.setProperty("--bg","#f5f0ff");
root.style.setProperty("--green","#b8a2ff");
root.style.setProperty("--green-dark","#8e78e0");
root.style.setProperty("--border","#ddd2ff");
root.style.setProperty("--text","#222222");
root.style.setProperty("--card","#ffffff");

break;

case "white":

root.style.setProperty("--bg","#ffffff");
root.style.setProperty("--green","#d8d8d8");
root.style.setProperty("--green-dark","#aaaaaa");
root.style.setProperty("--border","#ececec");
root.style.setProperty("--text","#222222");
root.style.setProperty("--card","#ffffff");

break;

}

}

function saveHistory(){

let history=
JSON.parse(
localStorage.getItem(
"plannerHistory"
) || "[]"
);

let totalTasks=0;
let completedTasks=0;

document
.querySelectorAll(".day-card")
.forEach(card=>{

card
.querySelectorAll(".task-row")
.forEach(row=>{

const text=
row.querySelector(
'input[type="text"]'
).value.trim();

const checked=
row.querySelector(
'input[type="checkbox"]'
).checked;

if(text!==""){

totalTasks++;

if(checked){

completedTasks++;

}

}

});

});

const overall=
document.getElementById(
"overallPercent"
).textContent;

const percent=
parseInt(overall);




let streak=1;

if(history.length){

const last=
history[
history.length-1
];

if(
parseInt(last.overall)>=70
&&
percent>=70
){

streak=
(last.streak || 1)+1;

}

}

const entry={


name:
profileName.value || "Unknown",



weekStart:
weekStart.value,

overall,
streak,

focus:
document.getElementById(
"focusInput"
).value,

reward:
document.getElementById(
"rewardInput"
).value,

affirmation:
document.getElementById(
"affirmationInput"
).value,

totalTasks,

completedTasks,

pendingTasks:
totalTasks-completedTasks,

achievement:
percent===100
? "🏆 Perfect Week"
: percent>=90
? "⭐ 90%+ Week"
: "—",

date:
new Date().toLocaleDateString()

};

history.push(entry);

localStorage.setItem(
"plannerHistory",
JSON.stringify(history)
);

}


const historyBtn=
document.getElementById(
"historyBtn"
);

const historyModal=
document.getElementById(
"historyModal"
);

const closeHistory=
document.getElementById(
"closeHistory"
);

if(historyBtn){

historyBtn.addEventListener(
"click",
showHistory
);

}

if(closeHistory){

closeHistory.addEventListener(
"click",
()=>{

historyModal.classList.remove(
"show"
);

});

}

function showHistory(){

const history=
JSON.parse(
localStorage.getItem(
"plannerHistory"
) || "[]"
);

const stats=
document.getElementById(
"lifetimeStats"
);

if(history.length){

const scores=
history.map(
h=>parseInt(h.overall)
);

const avg=
Math.round(
scores.reduce(
(a,b)=>a+b,0
)/scores.length
);

const best=
Math.max(...scores);

const worst=
Math.min(...scores);

stats.innerHTML=`

<div style="
padding:12px;
margin-bottom:15px;
border:1px solid var(--border);
border-radius:10px;
">

📚 Weeks:
${history.length}

<br>

📈 Average:
${avg}%

<br>

🏆 Best:
${best}%

<br>

📉 Worst:
${worst}%

</div>

`;

}

const container=
document.getElementById(
"historyList"
);

container.innerHTML="";

if(history.length===0){

container.innerHTML=
"No history available";

}else{

history
.slice()
.reverse()
.forEach(week=>{

container.innerHTML += `

<div style="
padding:12px;
margin-bottom:12px;
border:1px solid var(--border);
border-radius:10px;
background:var(--card);
">

<b>${week.overall}</b><br><br>

📅 ${week.weekStart || "No Date"}<br>

🎯 ${week.focus || "No Focus"}<br>

📋 ${week.completedTasks}/${week.totalTasks}<br>

🔥 Streak:
${week.streak || 1} Weeks<br>

⏳ Pending:
${week.pendingTasks}<br>

🏅 ${week.achievement}

</div>

`;

});

}

historyModal.classList.add(
"show"
);

}




