
const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");

const playerX = document.getElementById("player-x");
const playerO = document.getElementById("player-o");

const newGameButton = document.getElementById("new-game");
const resetButton = document.getElementById("reset-game");

// Send a move to FastAPI
async function makeMove(index) {
    try {
        const response = await fetch("/api/move", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                position: index
            })
        });

        const gameState = await response.json();

        if (!response.ok) {
            throw new Error(gameState.detail || "Move failed");
        }

        updateDisplay(gameState);

    } catch (error) {
        console.error("API error:", error);

        if (error.message === "Game is already over") {
            status.textContent = "This game is over. Start a new game!";
        } else {
            status.textContent = error.message;
        }
    }
}

// Send reset request to FastAPI
async function resetGame() {
    try {
        const response = await fetch("/api/reset", {
            method: "POST"
        });

        const gameState = await response.json();

        if (!response.ok) {
            throw new Error(gameState.detail || "Reset failed");
        }

        updateDisplay(gameState);

    } catch (error) {
        console.error("API error:", error);
        status.textContent = "Unable to reset the game.";
    }
}

// Display the game state returned by Python
function updateDisplay(gameState) {

    gameState.board.forEach((value, index) => {
        cells[index].textContent =
            value === " " ? "" : value;

        cells[index].disabled =
            value !== " " && value !== "";
    });

    const gameOver = gameState.winner !== null;

    if (gameState.winner === "Draw") {
        status.textContent = "It's a draw!";
    } else if (gameState.winner) {
        status.textContent =
            `Player ${gameState.winner} wins!`;
    } else {
        status.textContent =
            `Player ${gameState.current_player}'s turn`;
    }

    // Update player indicators
    playerX.classList.toggle(
        "active",
        gameState.current_player === "X" && !gameOver
    );

    playerO.classList.toggle(
        "active",
        gameState.current_player === "O" && !gameOver
    );

    playerX.querySelector(".player-status").textContent =
        gameOver
            ? "Game over"
            : gameState.current_player === "X"
                ? "Your turn"
                : "Waiting";

    playerO.querySelector(".player-status").textContent =
        gameOver
            ? "Game over"
            : gameState.current_player === "O"
                ? "Your turn"
                : "Waiting";
}

// Capture board clicks
cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);
        makeMove(index);
    });
});

// Capture reset button clicks
newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);

