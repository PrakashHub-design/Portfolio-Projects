const cells = document.querySelectorAll(".cell");
const restartBtn = document.getElementById("restart");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if(cell.innerText !== "" || !gameActive) return;

        cell.innerText = currentPlayer;

        if(checkWinner()) {
            statusText.innerText = `Player ${currentPlayer} wins!`;
            gameActive = false;
            return;
        }

        if(checkDraw()) {
            statusText.innerText = "It's a draw!";
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.innerText = `Player ${currentPlayer}'s turn`;
    });
});

function checkWinner() {
    return winPatterns.some(pattern => {
        const [a,b,c] = pattern;
        if(cells[a].innerText && cells[a].innerText === cells[b].innerText && cells[a].innerText === cells[c].innerText){
            cells[a].style.background = "#90ee90";
            cells[b].style.background = "#90ee90";
            cells[c].style.background = "#90ee90";
            return true;
        }
        return false;
    });
}

function checkDraw() {
    return [...cells].every(cell => cell.innerText !== "");
}

restartBtn.addEventListener("click", () => {
    cells.forEach(cell => {
        cell.innerText = "";
        cell.style.background = "";
    });
    currentPlayer = "X";
    gameActive = true;
    statusText.innerText = "Player X's turn";
});
