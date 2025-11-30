let randomNumber;
let turn = 1;
let p1Score = 0;
let p2Score = 0;

const startBtn = document.getElementById("start-btn");
const guessBtn = document.getElementById("guess-btn");

startBtn.addEventListener("click", () => {
  let p1 = document.getElementById("player1").value;
  let p2 = document.getElementById("player2").value;

  if (!p1 || !p2) {
    alert("Please enter both player names!");
    return;
  }

  document.getElementById("p1-name").innerText = p1;
  document.getElementById("p2-name").innerText = p2;

  document.getElementById("name-area").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  newRound();
});

function newRound() {
  randomNumber = Math.floor(Math.random() * 10) + 1;

  document.getElementById("turn-display").innerText =
    "Turn: Player " + turn;

  document.getElementById("message").innerText = "";
  document.getElementById("guess").value = "";
}

guessBtn.addEventListener("click", () => {
  let guess = Number(document.getElementById("guess").value);

  if (!guess || guess < 1 || guess > 10) {
    alert("Enter a number between 1 - 10");
    return;
  }

  if (guess === randomNumber) {
    document.getElementById("message").innerText = "Correct Guess! 🎉";

    showVictory();

    if (turn === 1) p1Score++;
    else p2Score++;

    document.getElementById("p1-score").innerText = p1Score;
    document.getElementById("p2-score").innerText = p2Score;

    setTimeout(newRound, 2000);
  } else {
    document.getElementById("message").innerText =
      guess < randomNumber ? "Too Low!" : "Too High!";

    turn = turn === 1 ? 2 : 1;

    document.getElementById("turn-display").innerText =
      "Turn: Player " + turn;
  }
});

function showVictory() {
  let v = document.getElementById("victory-screen");
  v.style.display = "block";

  setTimeout(() => {
    v.style.display = "none";
  }, 1800);
}
