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

const diceFaces = [
    "⚀",
    "⚁",
    "⚂",
    "⚃",
    "⚄",
    "⚅"
];
// ----------------------
// PLAYER VARIABLES
// ----------------------

let p1 = 1;
let p2 = 1;

movePlayer(player1, p1, -10);
movePlayer(player2, p2, 10);

let turn = 1;

// ----------------------
// SNAKES
// ----------------------

const snakes = {

99:78,
93:73,
96:75,
68:52,
64:36,
59:2,
54:34,
17:5

};

// ----------------------
// LADDERS
// ----------------------

const ladders = {

4:16,
19:38,
7:27,
30:50,
67:87,
80:99,
74:84,
71:91

};

// ----------------------
// BOARD COORDINATES
// ----------------------

// Part 4 will go here

// ----------------------
// MOVE PLAYER
// ----------------------

function movePlayer(player, position, offsetX = 0) {

    const board = document.getElementById("board");

    const boardWidth = board.clientWidth;
    const boardHeight = board.clientHeight;

    const cell = boardWidth / 10;

    let row = Math.floor((position - 1) / 10);
    let col = (position - 1) % 10;

    // Snake pattern
    if (row % 2 == 1) {
        col = 9 - col;
    }

    // Adjust these values to align with your board image
const marginX = 9;
const marginY = -9;

const x = marginX + col * cell + cell / 2 + offsetX;
const y = marginY + boardHeight - (row * cell + cell / 2);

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

    // If both players are on the same square
    if (p1 === p2) {

        movePlayer(player1, p1, -12);
        movePlayer(player2, p2, 12);

    } else {

        // Otherwise, keep both exactly in the center
        movePlayer(player1, p1, 0);
        movePlayer(player2, p2, 0);

    }

}

// ----------------------
// ROLL DICE
// ----------------------

rollBtn.onclick=function(){

    if(winner.textContent!="") return;

    let roll=Math.floor(Math.random()*6)+1;

    dice.textContent=diceFaces[roll-1];

    if(turn===1){

        if(p1+roll<=100){

            p1+=roll;

            // Ladder
if (ladders[p1]) {
    alert("🪜 Player 1 climbed a ladder!");
    p1 = ladders[p1];
}

// Snake
if (snakes[p1]) {
    alert("🐍 Player 1 was bitten by a snake!");
    p1 = snakes[p1];
}

        }

        if(p1===100){

            winner.textContent="🎉 Player 1 Wins!";

        }

        turn=2;

    }

    else{

    if(p2 + roll <= 100){

        p2 += roll;

        // Ladder
        if(ladders[p2]){
            alert("🪜 Player 2 climbed a ladder!");
            p2 = ladders[p2];
        }

        // Snake
        if(snakes[p2]){
            alert("🐍 Player 2 was bitten by a snake!");
            p2 = snakes[p2];
        }

    }

    if(p2 === 100){
        winner.textContent = "🎉 Player 2 Wins!";
    }

    turn = 1;

}

    updateBoard();

};

// ----------------------
// RESTART
// ----------------------

restartBtn.onclick=function(){

    p1=1;

    p2=1;

    turn=1;

    dice.textContent="⚀";

    winner.textContent="";

    updateBoard();

};
updateBoard();
