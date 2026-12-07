// ----------------------
// GAME VARIABLES
// ----------------------

const dice = document.getElementById("dice");
const rollBtn = document.getElementById("rollBtn");
const restartBtn = document.getElementById("restartBtn");

const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");

const player1PosText = document.getElementById("player1Pos");
const player2PosText = document.getElementById("player2Pos");

const turnText = document.getElementById("turn");
const winner = document.getElementById("winner");

// ----------------------
// DICE FACES
// ----------------------

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

// ----------------------
// SNAKES (head : tail)
// ----------------------

const snakes = {
    99: 78,
    96: 75,
    93: 73,
    66: 25,
    57: 36,
    53: 50,
    54: 34,
    16: 5,
    59: 19
};

// ----------------------
// LADDERS (bottom : top)
// ----------------------

const ladders = {
    4: 17,
    7: 34,
    12: 31,
    22: 43,
    32: 51,
    61: 81,
    64: 84,
    67: 87,
    71: 91
};

// ----------------------
// PLAYER VARIABLES
// ----------------------

let p1 = 1;
let p2 = 1;
let turn = 1;

// ----------------------
// MOVE PLAYER
// ----------------------

function movePlayer(player, position, offsetX = 0) {

    const board = document.getElementById("board");
    const boardSize = board.clientWidth;

    // Measurements of the new board picture:
    // the frame is 20/840 of the width, the squares are 800/840
    const margin = boardSize * (20 / 840);
    const cell = boardSize * (80 / 840);

    let row = Math.floor((position - 1) / 10);
    let col = (position - 1) % 10;

    // Snake pattern: every second row runs backwards
    if (row % 2 === 1) {
        col = 9 - col;
    }

    const x = margin + col * cell + cell / 2 + offsetX;
    const y = margin + (9 - row) * cell + cell / 2;

    player.style.left = x + "px";
    player.style.top = y + "px";
}

// ----------------------
// UPDATE DISPLAY
// ----------------------

function updateBoard() {

    player1PosText.textContent = p1;
    player2PosText.textContent = p2;

    turnText.textContent = (turn === 1) ? "Player 1" : "Player 2";

    if (p1 === p2) {
        // Both on the same square: sit side by side
        movePlayer(player1, p1, -12);
        movePlayer(player2, p2, 12);
    } else {
        // Otherwise exactly in the center
        movePlayer(player1, p1, 0);
        movePlayer(player2, p2, 0);
    }
}

// ----------------------
// ROLL DICE
// ----------------------

rollBtn.onclick = function () {

    if (winner.textContent != "") return;

    let roll = Math.floor(Math.random() * 6) + 1;
    dice.textContent = diceFaces[roll - 1];

    if (turn === 1) {

        if (p1 + roll <= 100) {

            p1 += roll;

            if (ladders[p1]) {
                alert("🪜 Player 1 climbed a ladder!");
                p1 = ladders[p1];
            }

            if (snakes[p1]) {
                alert("🐍 Player 1 was bitten by a snake!");
                p1 = snakes[p1];
            }
        }

        if (p1 === 100) {
            winner.textContent = "🎉 Player 1 Wins!";
        }

        turn = 2;

    } else {

        if (p2 + roll <= 100) {

            p2 += roll;

            if (ladders[p2]) {
                alert("🪜 Player 2 climbed a ladder!");
                p2 = ladders[p2];
            }

            if (snakes[p2]) {
                alert("🐍 Player 2 was bitten by a snake!");
                p2 = snakes[p2];
            }
        }

        if (p2 === 100) {
            winner.textContent = "🎉 Player 2 Wins!";
        }

        turn = 1;
    }

    updateBoard();
};

// ----------------------
// RESTART
// ----------------------

restartBtn.onclick = function () {

    p1 = 1;
    p2 = 1;
    turn = 1;

    dice.textContent = "⚀";
    winner.textContent = "";

    updateBoard();
};

// ----------------------
// START + KEEP ALIGNED WHEN THE WINDOW RESIZES
// ----------------------

window.addEventListener("resize", updateBoard);
updateBoard();
