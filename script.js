let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let allowClick = false;

const colors = ["red", "yellow", "green", "purple"];

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const subtitle = document.querySelector(".subtitle");
const restartBtn = document.getElementById("restart");
const allBtns = document.querySelectorAll(".btn");
const exitBtn = document.getElementById("exit");

let highScore = localStorage.getItem("highScore") || 0;
highScoreDisplay.textContent = highScore;


// Start on key press
document.addEventListener("keydown", () => {
    if (!started) startGame();
});

restartBtn.addEventListener("click", () => {
    resetGame();
    startGame();
});


exitBtn.addEventListener("click", () => {
    resetGame();
    subtitle.textContent = "Game exited. Press any key to start.";
});

function startGame() {
    started = true;
    restartBtn.classList.remove("hidden");   // ✅ show restart
    exitBtn.classList.remove("hidden");

    subtitle.textContent = "";
    nextLevel();
}


function nextLevel() {
    userSeq = [];
    level++;
    scoreDisplay.textContent = level;

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    gameSeq.push(randomColor);

    playSequence();
}


function playSequence() {
    allowClick = false;

    let i = 0;
    const interval = setInterval(() => {
        flashButton(gameSeq[i]);
        i++;

        if (i >= gameSeq.length) {
            clearInterval(interval);
            allowClick = true;
        }
    }, 600);
}


function flashButton(color) {
    const btn = document.getElementById(color);
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 300);
}


allBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (!allowClick) return;

        const userColor = btn.id;
        userSeq.push(userColor);

        btn.classList.add("userflash");
        setTimeout(() => btn.classList.remove("userflash"), 200);

        checkAnswer(userSeq.length - 1);
    });
});


function checkAnswer(index) {
    if (userSeq[index] === gameSeq[index]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(nextLevel, 1000);
        }
    } else {
        gameOver();
    }
}


function gameOver() {
    subtitle.innerHTML = `Game Over! Press any key to restart`;
    document.body.classList.add("game-over");

    setTimeout(() => {
        document.body.classList.remove("game-over");
    }, 300);

    // Update High Score
    if (level > highScore) {
        highScore = level;
        localStorage.setItem("highScore", highScore);
        highScoreDisplay.textContent = highScore;
    }

    resetGame();
}


function resetGame() {
    started = false;
    allowClick = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
    scoreDisplay.textContent = 0;

    restartBtn.classList.add("hidden");  
    exitBtn.classList.add("hidden");  // ✅ hide restart
}

