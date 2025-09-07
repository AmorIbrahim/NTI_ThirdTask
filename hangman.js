const wordBank = {
    easy: ["CAT","DOG","SUN","CAR","BOOK","FISH","BIRD","TREE","MOON","STAR"],
    medium: ["PYTHON","MONITOR","PRINTER","WINDOWS","PROGRAM","KEYBOARD","NETWORK","BUTTON","LAPTOP","DATABASE"],
    hard: ["JAVASCRIPT","DEVELOPER","INTERNETWORK","ALGORITHM","PROGRAMMING","FRAMEWORK","COMPILER","FUNCTIONALITY","INFRASTRUCTURE","APPLICATION"]
};

const englishLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let chosenWord, guessed, attempts;
let ctx = document.getElementById("hangmanCanvas").getContext("2d");
let wins = 0, losses = 0;

function updateScoreboard() {
  document.getElementById("scoreboard").textContent = `Wins: ${wins} | Losses: ${losses}`;
}

function startGame() {
  const difficulty = document.getElementById("difficulty").value;
  const words = wordBank[difficulty];

  chosenWord = words[Math.floor(Math.random() * words.length)];
  guessed = Array(chosenWord.length).fill("_");
  attempts = 6;

  document.getElementById("word").textContent = guessed.join(" ");
  document.getElementById("message").textContent = "";
  document.getElementById("attempts").textContent = "Attempts Left: " + attempts;

  ctx.clearRect(0, 0, 200, 250);
  drawBase();
  drawMan();

  const lettersDiv = document.getElementById("letters");
  lettersDiv.innerHTML = "";
  englishLetters.split("").forEach(letter => {
    let btn = document.createElement("button");
    btn.textContent = letter;
    btn.id = "btn-" + letter;
    btn.className = "btn btn-outline-primary btn-sm m-1 shadow-sm"; // Bootstrap style
    btn.onclick = () => guess(letter, btn);
    lettersDiv.appendChild(btn);
  });
}

function guess(letter, btn) {
  if (!btn || btn.disabled || attempts === 0) return;
  btn.disabled = true;

  if (chosenWord.includes(letter)) {
    for (let i = 0; i < chosenWord.length; i++) {
      if (chosenWord[i] === letter) guessed[i] = letter;
    }
    document.getElementById("word").textContent = guessed.join(" ");
    if (!guessed.includes("_")) {
      document.getElementById("message").textContent = "🎉 You Win! Word: " + chosenWord;
      document.getElementById("message").className = "mb-3 fs-5 text-success";
      wins++;
      updateScoreboard();
      document.getElementById("winSound").play();
      endGame();
    }
  } else {
    if (attempts > 0) attempts--;
    document.getElementById("attempts").textContent = "Attempts Left: " + attempts;
    drawHangman(6 - attempts);
    if (attempts === 0) {
      document.getElementById("message").textContent = "😢 You Lost! Word was: " + chosenWord;
      document.getElementById("message").className = "mb-3 fs-5 text-danger";
      losses++;
      updateScoreboard();
      document.getElementById("loseSound").play();
      endGame();
    }
  }
}

function endGame() {
  document.querySelectorAll("#letters button").forEach(btn => btn.disabled = true);
  document.getElementById("restart").textContent = "Play Again";
}

function drawBase() {
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#000";
  ctx.beginPath();
  ctx.moveTo(10, 230); ctx.lineTo(190, 230);
  ctx.moveTo(50, 230); ctx.lineTo(50, 20);
  ctx.lineTo(150, 20);
  ctx.lineTo(150, 50);
  ctx.stroke();
}

function drawMan() {
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#000";
  ctx.beginPath();
  ctx.arc(150, 70, 20, 0, Math.PI * 2);
  ctx.moveTo(150, 90); ctx.lineTo(150, 150);
  ctx.moveTo(150, 110); ctx.lineTo(120, 130);
  ctx.moveTo(150, 110); ctx.lineTo(180, 130);
  ctx.moveTo(150, 150); ctx.lineTo(130, 190);
  ctx.moveTo(150, 150); ctx.lineTo(170, 190);
  ctx.stroke();
}

function drawHangman(step) {
  ctx.clearRect(0, 0, 200, 250);
  drawBase();

  ctx.lineWidth = 2;
  ctx.strokeStyle = "#f00";
  let ropeTop = 50;
  let ropeLength = 20 + step * 5;
  ctx.beginPath();
  ctx.moveTo(150, ropeTop);
  ctx.lineTo(150, ropeTop + ropeLength);
  ctx.stroke();

  let headX = 150;
  let headY = 70 + ropeLength;
  let headRadius = 20;
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#000";
  ctx.beginPath();
  ctx.arc(headX, headY, headRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(headX - 7, headY - 5); ctx.lineTo(headX - 3, headY - 5);
  ctx.moveTo(headX + 3, headY - 5); ctx.lineTo(headX + 7, headY - 5);
  ctx.stroke();

  ctx.beginPath();
  if(step <= 2){ 
    ctx.arc(headX, headY + 5, 7, 0, Math.PI, false);
  } else if(step <= 4){ 
    ctx.arc(headX, headY + 12, 7, Math.PI, 0, false);
  } else if(step === 5){ 
    ctx.moveTo(headX - 5, headY + 10);
    ctx.lineTo(headX + 5, headY + 10);
  } else if(step >= 6){ 
    ctx.moveTo(headX - 7, headY - 5);
    ctx.lineTo(headX - 3, headY - 1);
    ctx.moveTo(headX + 3, headY - 1);
    ctx.lineTo(headX + 7, headY - 5);
    ctx.moveTo(headX - 7, headY + 7);
    ctx.lineTo(headX + 7, headY + 7);
  }
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(150, 90 + ropeLength); ctx.lineTo(150, 150 + ropeLength);
  ctx.moveTo(150, 110 + ropeLength); ctx.lineTo(120, 130 + ropeLength);
  ctx.moveTo(150, 110 + ropeLength); ctx.lineTo(180, 130 + ropeLength);
  ctx.moveTo(150, 150 + ropeLength); ctx.lineTo(130, 190 + ropeLength);
  ctx.moveTo(150, 150 + ropeLength); ctx.lineTo(170, 190 + ropeLength);
  ctx.stroke();
}

document.addEventListener("keydown", (e) => {
  const letter = e.key.toUpperCase();
  if (englishLetters.includes(letter)) {
    const btn = document.getElementById("btn-" + letter);
    if (btn && !btn.disabled) guess(letter, btn);
  }
});

startGame();
