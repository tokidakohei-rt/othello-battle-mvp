const BOARD_SIZE = 8;
const BLACK = 'black';
const WHITE = 'white';
const EMPTY = null;

let board = [];
let currentPlayer = BLACK;
let gameOver = false;

const boardElement = document.getElementById('board');
const blackScoreElement = document.getElementById('black-score');
const whiteScoreElement = document.getElementById('white-score');
const turnIndicatorElement = document.getElementById('turn-indicator');
const resetBtn = document.getElementById('reset-btn');
const blackScoreContainer = document.getElementById('black-score-container');
const whiteScoreContainer = document.getElementById('white-score-container');

function initGame() {
    board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(EMPTY));
    currentPlayer = BLACK;
    gameOver = false;

    // Initial setup
    const mid = BOARD_SIZE / 2;
    board[mid - 1][mid - 1] = WHITE;
    board[mid - 1][mid] = BLACK;
    board[mid][mid - 1] = BLACK;
    board[mid][mid] = WHITE;

    renderBoard();
    updateScore();
    updateTurnIndicator();
}

function renderBoard() {
    boardElement.innerHTML = '';
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = r;
            cell.dataset.col = c;
            
            if (board[r][c]) {
                const disc = document.createElement('div');
                disc.classList.add('disc', board[r][c]);
                cell.appendChild(disc);
            } else if (isValidMove(r, c, currentPlayer)) {
                cell.classList.add('valid-move');
            }

            cell.addEventListener('click', () => handleMove(r, c));
            boardElement.appendChild(cell);
        }
    }
}

function handleMove(r, c) {
    if (gameOver || board[r][c] !== EMPTY) return;

    if (isValidMove(r, c, currentPlayer)) {
        flipDiscs(r, c, currentPlayer);
        board[r][c] = currentPlayer;
        
        switchTurn();
        renderBoard();
        updateScore();
    }
}

function isValidMove(r, c, player) {
    if (board[r][c] !== EMPTY) return false;

    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1]
    ];

    const opponent = player === BLACK ? WHITE : BLACK;

    for (let [dr, dc] of directions) {
        let nr = r + dr;
        let nc = c + dc;
        let foundOpponent = false;

        while (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE) {
            if (board[nr][nc] === opponent) {
                foundOpponent = true;
            } else if (board[nr][nc] === player) {
                if (foundOpponent) return true;
                break;
            } else {
                break;
            }
            nr += dr;
            nc += dc;
        }
    }
    return false;
}

function flipDiscs(r, c, player) {
    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1]
    ];

    const opponent = player === BLACK ? WHITE : BLACK;

    for (let [dr, dc] of directions) {
        let nr = r + dr;
        let nc = c + dc;
        let discsToFlip = [];

        while (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE) {
            if (board[nr][nc] === opponent) {
                discsToFlip.push([nr, nc]);
            } else if (board[nr][nc] === player) {
                if (discsToFlip.length > 0) {
                    discsToFlip.forEach(([fr, fc]) => {
                        board[fr][fc] = player;
                    });
                }
                break;
            } else {
                break;
            }
            nr += dr;
            nc += dc;
        }
    }
}

function switchTurn() {
    currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
    
    // Check if the new player has valid moves
    if (!hasValidMoves(currentPlayer)) {
        alert(`${currentPlayer === BLACK ? "Black" : "White"} has no moves! Passing turn.`);
        currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
        
        // Check if the other player also has no moves (Game Over)
        if (!hasValidMoves(currentPlayer)) {
            endGame();
        }
    }
    updateTurnIndicator();
}

function hasValidMoves(player) {
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            if (isValidMove(r, c, player)) return true;
        }
    }
    return false;
}

function updateScore() {
    let blackCount = 0;
    let whiteCount = 0;
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            if (board[r][c] === BLACK) blackCount++;
            if (board[r][c] === WHITE) whiteCount++;
        }
    }
    blackScoreElement.textContent = blackCount;
    whiteScoreElement.textContent = whiteCount;
}

function updateTurnIndicator() {
    turnIndicatorElement.textContent = `${currentPlayer === BLACK ? "Black" : "White"}'s Turn`;
    if (currentPlayer === BLACK) {
        blackScoreContainer.classList.add('active');
        whiteScoreContainer.classList.remove('active');
    } else {
        whiteScoreContainer.classList.add('active');
        blackScoreContainer.classList.remove('active');
    }
}

function endGame() {
    gameOver = true;
    let blackCount = parseInt(blackScoreElement.textContent);
    let whiteCount = parseInt(whiteScoreElement.textContent);
    let message = "";

    if (blackCount > whiteCount) {
        message = "Black Wins!";
    } else if (whiteCount > blackCount) {
        message = "White Wins!";
    } else {
        message = "It's a Draw!";
    }
    turnIndicatorElement.textContent = message;
    alert(message);
}

resetBtn.addEventListener('click', initGame);

// Start the game
initGame();
