// Pong Game Logic in JavaScript

// Constants for the game
const canvasWidth = 800;
const canvasHeight = 400;
const ballSize = 10;
const paddleWidth = 10;
const paddleHeight = 80;
const playerSpeed = 5;
const aiSpeed = 5;

// Game Variables
let ball = { x: canvasWidth / 2, y: canvasHeight / 2, dx: 3, dy: 3 };
let playerPaddle = { y: canvasHeight / 2 - paddleHeight / 2 }; 
let aiPaddle = { y: canvasHeight / 2 - paddleHeight / 2 }; 
let playerScore = 0;
let aiScore = 0;

// Setup Canvas
const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
canvas.width = canvasWidth;
canvas.height = canvasHeight;
const ctx = canvas.getContext('2d');

// Main Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

function update() {
    // Move the ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom
    if (ball.y <= 0 || ball.y >= canvasHeight) {
        ball.dy *= -1;
    }

    // Ball collision with paddles
    if (ball.x <= paddleWidth && ball.y > playerPaddle.y && ball.y < playerPaddle.y + paddleHeight) {
        ball.dx *= -1;
    } else if (ball.x >= canvasWidth - paddleWidth && ball.y > aiPaddle.y && ball.y < aiPaddle.y + paddleHeight) {
        ball.dx *= -1;
    }

    // Ball out of bounds
    if (ball.x < 0) {
        aiScore++;
        resetBall();
    } else if (ball.x > canvasWidth) {
        playerScore++;
        resetBall();
    }

    // AI movement
    if (aiPaddle.y + paddleHeight / 2 < ball.y) {
        aiPaddle.y += aiSpeed;
    } else {
        aiPaddle.y -= aiSpeed;
    }

    // Keep AI paddle within the canvas
    aiPaddle.y = Math.max(0, Math.min(canvasHeight - paddleHeight, aiPaddle.y));
}

function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Draw paddles
    ctx.fillStyle = 'blue';
    ctx.fillRect(0, playerPaddle.y, paddleWidth, paddleHeight);
    ctx.fillStyle = 'red';
    ctx.fillRect(canvasWidth - paddleWidth, aiPaddle.y, paddleWidth, paddleHeight);

    // Draw ball
    ctx.fillStyle = 'black';
    ctx.fillRect(ball.x, ball.y, ballSize, ballSize);

    // Draw scores
    ctx.font = '32px Arial';
    ctx.fillText(playerScore, canvasWidth / 4, 50);
    ctx.fillText(aiScore, (canvasWidth * 3) / 4, 50);
}

function resetBall() {
    ball.x = canvasWidth / 2;
    ball.y = canvasHeight / 2;
    ball.dx = -ball.dx;
    ball.dy = 3;
}

// Start game loop
gameLoop();

// Event listeners for paddle movement
window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' && playerPaddle.y > 0) {
        playerPaddle.y -= playerSpeed;
    } else if (event.key === 'ArrowDown' && playerPaddle.y < canvasHeight - paddleHeight) {
        playerPaddle.y += playerSpeed;
    }
});