const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const computerBtn = document.getElementById("computer-btn");

const xScoreText = document.getElementById("x-score");
const oScoreText = document.getElementById("o-score");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;
let vsComputer = false;

let xScore = 0;
let oScore = 0;

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

initializeGame();

function initializeGame(){

    cells.forEach(cell => cell.addEventListener("click", cellClicked));

    restartBtn.addEventListener("click", restartGame);

    computerBtn.addEventListener("click", () => {
        vsComputer = true;
        restartGame();
        statusText.textContent = "Player X vs Computer";
    });

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function cellClicked(){

    const cellIndex = this.dataset.index;

    if(board[cellIndex] !== "" || !running){
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();

    if(vsComputer && running && currentPlayer === "O"){
        setTimeout(computerMove, 500);
    }
}

function updateCell(cell, index){

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer(){

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner(){

    let roundWon = false;

    for(let i = 0; i < winConditions.length; i++){

        const condition = winConditions[i];

        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        if(a === "" || b === "" || c === ""){
            continue;
        }

        if(a === b && b === c){

            roundWon = true;

            condition.forEach(index => {
                cells[index].classList.add("winner");
            });

            break;
        }
    }

    if(roundWon){

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        if(currentPlayer === "X"){
            xScore++;
            xScoreText.textContent = xScore;
        } else {
            oScore++;
            oScoreText.textContent = oScore;
        }

        running = false;

    } else if(!board.includes("")){

        statusText.textContent = "🤝 Draw!";
        running = false;

    } else {

        changePlayer();
    }
}

function restartGame(){

    currentPlayer = "X";

    board = ["", "", "", "", "", "", "", "", ""];

    running = true;

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winner");
    });
}

function computerMove(){

    let emptyCells = [];

    board.forEach((cell,index) => {
        if(cell === ""){
            emptyCells.push(index);
        }
    });

    const randomIndex =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    board[randomIndex] = "O";

    cells[randomIndex].textContent = "O";

    checkWinner();
}