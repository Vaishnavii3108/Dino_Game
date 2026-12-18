
let score = 0;
let gameRunning = false;
let obstacleLeft = 550;
let gameLoop;
let isJumping = false;

function startGame() {

    clearInterval(gameLoop);

    score = 0;
    obstacleLeft = 550;
    gameRunning = true;
    isJumping = false;

    const dino = document.getElementById("dino");
    const obstacle = document.getElementById("obstacle");

    document.getElementById("score").innerText = score;

    dino.style.bottom = "0px";
    obstacle.style.left = obstacleLeft + "px";

    gameLoop = setInterval(function() {

        obstacleLeft -= 5;
        obstacle.style.left = obstacleLeft + "px";

        // Reset cactus position
        if (obstacleLeft < -40) {
            obstacleLeft = 600;
        }

        // Collision detection
        let d = dino.getBoundingClientRect();
        let c = obstacle.getBoundingClientRect();

        if (
            d.right > c.left + 5 &&
            d.left < c.right - 5 &&
            d.bottom > c.top + 5
        ) {

            clearInterval(gameLoop);
            gameRunning = false;

            alert("GAME OVER! Your Score: " + score);
        }

    }, 20);
}

// Jump function
document.addEventListener("keydown", function(event) {

    if (
        event.code === "Space" &&
        gameRunning &&
        !isJumping
    ) {

        event.preventDefault();

        isJumping = true;

        let dino = document.getElementById("dino");

        // Dinosaur jumps
        dino.style.bottom = "100px";

        // Increase score
        score++;

        document.getElementById("score").innerText = score;

        setTimeout(function() {

            dino.style.bottom = "0px";
            isJumping = false;

        }, 500);
    }

});
