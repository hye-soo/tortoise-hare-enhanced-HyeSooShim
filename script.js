//render the track
//start the race with a button click
//trigger the move every second (setInterval())
//move the tortoise randomly (math.random())
//move the hare randomly (math.random())
//fix position if they go beyond the track range(0-70)
//render the track with the new positions
//when one of the animals reach 70 or more, race ends, show results===>
//display the winner
//display the log

const TRACK_LENGTH = 70; // sometimesfor constant varible are all CAPS, 100% of the track
const startBtn = document.getElementById("startBtn");
const messageEl = document.getElementById("message");
const trackEl = document.getElementById("track");
const log = document.getElementById("log");
let tortoiseWins = 0;
let hareWins = 0;

const tScoreEl = document.getElementById("tScore");
const hScoreEl = document.getElementById("hScore");
let tortoisePosition = 1;
let harePosition = 1;
let raceIntervalId = null;
let stepCount = 0;

//render the track
function renderTrack() {
  trackEl.innerHTML = "";
  for (let i = 1; i <= TRACK_LENGTH; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell"); //add the class cell to the div

    let isTortoiseHere = tortoisePosition === i;
    let isHareHere = harePosition === i;

    if (isTortoiseHere && isHareHere) {
      cell.classList.add("both");
      cell.textContent = "BANG!!!";
    } else if (isTortoiseHere) {
      cell.classList.add("tortoise");
      cell.textContent = "🐢";
    } else if (isHareHere) {
      cell.classList.add("hare");
      cell.textContent = "🐇";
    }
    trackEl.appendChild(cell); //70 children
  }
}
// function renderTrack() {
//   trackEl.innerHTML = `
//     <div class="tortoise" style="left: ${tortoisePosition}%"></div>
//     <div class="hare" style="left: ${harePosition}%"></div>
//     `;
// }

//start the race with a button click
startBtn.addEventListener("click", startRace);
//callback from event listener
function startRace() {
  messageEl.textContent = "BANG!! AND THE ARE OFF!!!";
  //avoid for users to double click
  startBtn.disabled = true;

  //avoid double tracks
  if (raceIntervalId !== null) {
    clearInterval(raceIntervalId);
  }
  //start the interval //trigger the move every second (setInterval())
  raceIntervalId = setInterval(raceStep, 1000); //1000ms = 1 second
}

function raceStep() {
  stepCount++; //or stepCound+=1
  //move the tortoise randomly (math.random())
  moveTortoise();
  //move the hare randomly (math.random())
  moveHare();
  //fix position if they go below 0 or above 70
  clampPositions();

  //when one of the animals reach 70 or more, race ends, show results -> win is just once, so we can do it inside this function
  if (tortoisePosition >= TRACK_LENGTH || harePosition >= TRACK_LENGTH) {
    clearInterval(raceIntervalId);
    raceIntervalId = null;
    showResult();
    startBtn.disabled = false;
  }

  //render the track with the new positions
  renderTrack();
}

function moveTortoise() {
  let roll = Math.floor(Math.random() * 10) + 1;

  if (roll >= 1 && roll <= 5) {
    //1-5 fast plod (ploding = walk slowly)
    tortoisePosition += 4;
  } else if (roll >= 6 && roll <= 7) {
    //6-7 slip
    tortoisePosition -= 5;
  } else {
    //8-10 slow plod
    tortoisePosition += 1;
  }
}

function moveHare() {
  let roll = Math.floor(Math.random() * 10) + 1;

  if (roll >= 1 && roll <= 2) {
    //1-2 sleep:no move
    harePosition += 0;
  } else if (roll >= 3 && roll <= 4) {
    //3-4 big hop
    harePosition += 9;
  } else if (roll === 5) {
    harePosition -= 12;
  } else if (roll >= 6 && roll <= 8) {
    //small hop
    harePosition += 2;
  } else {
    //9-10 smalll slip
    harePosition -= 4;
  }
}

function clampPositions() {
  //math.max = compare 1 and tortoise Position, take bigger numnber and math min = compare 70 and the result of math.max ==> take smaller number
  tortoisePosition = Math.min(TRACK_LENGTH, Math.max(1, tortoisePosition));
  harePosition = Math.min(TRACK_LENGTH, Math.max(1, harePosition));
}

function showResult() {
  if (tortoisePosition >= TRACK_LENGTH && harePosition >= TRACK_LENGTH) {
    messageEl.textContent = "It's a TIE!!!";
  } else if (tortoisePosition >= TRACK_LENGTH) {
    messageEl.textContent = "Tortoise Wins!!!";
    tortoiseWins++;
  } else if (harePosition >= TRACK_LENGTH) {
    messageEl.textContent = "Hare Wins!!!";
    hareWins++;
  } else {
    messageEl.textContent = "Race is still going on!";
  }
  // update scoreboard
  tScoreEl.textContent = tortoiseWins;
  hScoreEl.textContent = hareWins;
}

//initial render of the empty track
renderTrack();
