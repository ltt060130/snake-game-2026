const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const GRID_SIZE = 20;
const CANVAS_SIZE = 400;
const GRID_COUNT = CANVAS_SIZE / GRID_SIZE;

let snake = [];
let food = {};
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let score = 0;
let highScore = 0;
let gameLoop = null;
let isPaused = false;
let isGameOver = false;

const START_BUTTON = document.getElementById('startBtn');
const PAUSE_BUTTON = document.getElementById('pauseBtn');
const RESTART_BUTTON = document.getElementById('restartBtn');
const GAME_OVER = document.getElementById('gameOver');
const GAME_PAUSED = document.getElementById('gamePaused');
const CURRENT_SCORE = document.getElementById('currentScore');
const HIGH_SCORE = document.getElementById('highScore');
const FINAL_SCORE = document.getElementById('finalScore');

function initGame() {
    snake = [
        { x: 9, y: 10 },
        { x: 8, y: 10 },
        { x: 7, y: 10 }
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    isPaused = false;
    isGameOver = false;
    generateFood();
    loadHighScore();
    updateScoreDisplay();
    hideGameOver();
    hidePause();
}

function generateFood() {
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * GRID_COUNT),
            y: Math.floor(Math.random() * GRID_COUNT)
        };
    } while (isOnSnake(newFood));
    food = newFood;
}

function isOnSnake(position) {
    return snake.some(segment => segment.x === position.x && segment.y === position.y);
}

function draw() {
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.strokeStyle = '#2a2a2a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_COUNT; i++) {
        ctx.beginPath();
        ctx.moveTo(i * GRID_SIZE, 0);
        ctx.lineTo(i * GRID_SIZE, CANVAS_SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * GRID_SIZE);
        ctx.lineTo(CANVAS_SIZE, i * GRID_SIZE);
        ctx.stroke();
    }

    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2,
        food.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();

    snake.forEach((segment, index) => {
        if (index === 0) {
            ctx.fillStyle = '#00ff00';
        } else {
            const opacity = 1 - (index / snake.length) * 0.4;
            ctx.fillStyle = `rgba(0, 204, 0, ${opacity})`;
        }
        ctx.fillRect(
            segment.x * GRID_SIZE + 1,
            segment.y * GRID_SIZE + 1,
            GRID_SIZE - 2,
            GRID_SIZE - 2
        );
    });
}

function move() {
    if (isPaused || isGameOver) return;

    direction = { ...nextDirection };

    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

    if (head.x < 0 || head.x >= GRID_COUNT || head.y < 0 || head.y >= GRID_COUNT) {
        gameOver();
        return;
    }

    if (isOnSnake(head)) {
        gameOver();
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        updateScoreDisplay();
        generateFood();
    } else {
        snake.pop();
    }
}

function gameOver() {
    isGameOver = true;
    clearInterval(gameLoop);
    
    if (score > highScore) {
        highScore = score;
        saveHighScore();
        HIGH_SCORE.textContent = highScore;
    }
    
    FINAL_SCORE.textContent = score;
    showGameOver();
    updateButtons();
}

function showGameOver() {
    GAME_OVER.classList.add('show');
}

function hideGameOver() {
    GAME_OVER.classList.remove('show');
}

function showPause() {
    GAME_PAUSED.classList.add('show');
}

function hidePause() {
    GAME_PAUSED.classList.remove('show');
}

function updateScoreDisplay() {
    CURRENT_SCORE.textContent = score;
}

function saveHighScore() {
    localStorage.setItem('snakeHighScore', highScore.toString());
}

function loadHighScore() {
    const saved = localStorage.getItem('snakeHighScore');
    if (saved) {
        highScore = parseInt(saved, 10);
        HIGH_SCORE.textContent = highScore;
    }
}

function updateButtons() {
    START_BUTTON.disabled = !isGameOver && gameLoop !== null;
    PAUSE_BUTTON.disabled = isGameOver || gameLoop === null;
    RESTART_BUTTON.disabled = gameLoop === null;
}

function startGame() {
    if (gameLoop !== null) return;
    
    initGame();
    updateButtons();
    
    let speed = 150;
    gameLoop = setInterval(() => {
        move();
        draw();
        const speedIncrease = Math.floor(score / 50);
        const currentSpeed = Math.max(50, speed - speedIncrease * 10);
        clearInterval(gameLoop);
        gameLoop = setInterval(() => {
            move();
            draw();
        }, currentSpeed);
    }, speed);
}

function togglePause() {
    if (isGameOver) return;
    
    isPaused = !isPaused;
    
    if (isPaused) {
        clearInterval(gameLoop);
        showPause();
        PAUSE_BUTTON.textContent = '继续';
    } else {
        let speed = 150;
        const speedIncrease = Math.floor(score / 50);
        const currentSpeed = Math.max(50, speed - speedIncrease * 10);
        gameLoop = setInterval(() => {
            move();
            draw();
        }, currentSpeed);
        hidePause();
        PAUSE_BUTTON.textContent = '暂停';
    }
}

function restartGame() {
    if (gameLoop !== null) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
    initGame();
    updateButtons();
}

function handleKeyDown(e) {
    if (!gameLoop || isGameOver) return;

    const keyMap = {
        'ArrowUp': { x: 0, y: -1 },
        'ArrowDown': { x: 0, y: 1 },
        'ArrowLeft': { x: -1, y: 0 },
        'ArrowRight': { x: 1, y: 0 },
        'w': { x: 0, y: -1 },
        'W': { x: 0, y: -1 },
        's': { x: 0, y: 1 },
        'S': { x: 0, y: 1 },
        'a': { x: -1, y: 0 },
        'A': { x: -1, y: 0 },
        'd': { x: 1, y: 0 },
        'D': { x: 1, y: 0 }
    };

    const newDirection = keyMap[e.key];
    if (newDirection) {
        e.preventDefault();
        if (newDirection.x !== -direction.x || newDirection.y !== -direction.y) {
            nextDirection = newDirection;
        }
    }

    if (e.key === ' ') {
        e.preventDefault();
        togglePause();
    }
}

document.addEventListener('keydown', handleKeyDown);

loadHighScore();
draw();