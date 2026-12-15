// SNAKE GAME
const gameArea = document.getElementById("game-area");
const ctx = gameArea.getContext("2d");
const score = document.getElementById("score");
const highScore = document.getElementById("high-score");
const timer = document.getElementById("time");
const message = document.getElementById("message");
const startBtn = document.getElementById("start-game");
const resetBtn = document.getElementById("reset-game");

const gridSize = 20;
const tileCount = gameArea.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let food = { x: 15, y: 15 };
let dx = 0;
let dy = 0;
let scoreCount = 0;
let highScoreCount = 0;
let timerCount = 0;
let gameSpeed = 100;
let changingDirection = false;
let gameRunning = false;
let gameLoopTimeout;
let timerInterval;

function startGame() {
    if (gameRunning) return;
    gameRunning = true;
    message.textContent = "Use W, A, S, D to move!";
    if (dx === 0 && dy === 0) {
        dx = 1;
        dy = 0;
    }

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timerCount++;
        timer.textContent = timerCount;
    }, 1000);

    main();
}

function main() {
    if (!gameRunning) return;

    if (didGameEnd()) {
        gameRunning = false;
        clearInterval(timerInterval);
        if (scoreCount > highScoreCount) {
            highScoreCount = scoreCount;
            highScore.textContent = highScoreCount;
        }
        message.textContent = "Game Over! Final Score: " + scoreCount + ". Press Reset to play again.";
        return;
    }

    changingDirection = false;
    gameLoopTimeout = setTimeout(function onTick() {
        clearGame();
        drawFood();
        moveSnake();
        drawSnake();
        main();
    }, gameSpeed);
}

function clearGame() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, gameArea.width, gameArea.height);
}

function drawSnake() {
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#df2097" : "#ce31b6";
        ctx.strokeStyle = "black";
        ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
        ctx.strokeRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
    });
}

function moveSnake() {
    if (dx === 0 && dy === 0) return;
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        scoreCount += 1;
        score.textContent = scoreCount;
        spawnFood();
    } else {
        snake.pop();
    }
}

function drawFood() {
    ctx.fillStyle = "#f30c11";
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function spawnFood() {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);
    snake.forEach(part => {
        if (part.x === food.x && part.y === food.y) spawnFood();
    });
}

function didGameEnd() {
    if (dx === 0 && dy === 0) return false;
    const head = snake[0];
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        return true;
    }
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function resetGame() {
    gameRunning = false;
    clearTimeout(gameLoopTimeout);
    clearInterval(timerInterval);

    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    scoreCount = 0;
    timerCount = 0;
    score.textContent = scoreCount;
    timer.textContent = timerCount;
    message.textContent = "Press START GAME to play!";

    spawnFood();
    clearGame();
    drawFood();
    drawSnake();
}

document.addEventListener("keydown", function(event) {
    if (!gameRunning || changingDirection) return;
    const keyPressed = event.key.toLowerCase();
    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (keyPressed === "a" && !goingRight) { dx = -1; dy = 0; changingDirection = true; }
    if (keyPressed === "w" && !goingDown)  { dx = 0; dy = -1; changingDirection = true; }
    if (keyPressed === "d" && !goingLeft)  { dx = 1; dy = 0; changingDirection = true; }
    if (keyPressed === "s" && !goingUp)    { dx = 0; dy = 1; changingDirection = true; }
});

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);

// Draw initial board on load
resetGame();
