import App from "./app";
import { PlayerType } from "./player";
import { BOARD_SIZE } from "./gameboard";

export default function startPage() {
    loadPage();

    initializeComputerBoard();
    initializeResetBtn();
    initializeRandomizeBtn();
}

function loadPage() {
    loadBoards();
    loadTurn();
    loadResult();
    // loadRandomize();
}

function loadBoards() {
    loadBoard(App.getRealPrettyGameboard(), PlayerType.REAL);
    loadBoard(App.getComputerPrettyGameboard(), PlayerType.COMPUTER);
}

function loadBoard(board, player) {
    const tds = document.querySelectorAll(`#${player} td`);
    tds.forEach((td, index) => {
        // 1D to 2D mapping
        const x = Math.floor(index / BOARD_SIZE);
        const y = index % BOARD_SIZE;

        td.textContent = board[y][x];
    });
}

function initializeComputerBoard() {
    const tds = document.querySelectorAll(`#computer td`);

    tds.forEach((td, index) => {
        // 1D to 2D mapping
        const x = Math.floor(index / 10);
        const y = index % 10;

        td.addEventListener('click', async () => {
            document.getElementById('randomize-ship-placement-btn').style.display = 'none';

            // Ignore clicks while computer is playing and when a game is not ongoing
            if (App.computerPlaying || !App.gameOngoing) {
                return;
            }

            const gameboard = App.getComputerGameboard();
            const isMissed = gameboard.receiveAttack([y, x]);
            loadPage();

            // all ship sunk, so real player win
            if (gameboard.isAllShipSunk()) {
                App.endGame(PlayerType.REAL);
                loadPage();
                return;
            }

            // real player missed → computer's turn
            if (isMissed) {
                App.switchTurn();
                loadTurn();

                await computerTurn();
            }
        });
    });
}

async function computerTurn() {
    // lock immediately
    App.computerPlaying = true;

    while (App.gameOngoing && App.currentTurn === PlayerType.COMPUTER) {
        await wait(2000);

        const isMissed = App.playComputerTurn();
        loadPage();

        // all ship sunk, so computer player win
        if (App.getRealGameboard().isAllShipSunk()) {
            App.endGame(PlayerType.COMPUTER);
            loadPage();

            return;
        }

        // computer missed → real player's turn
        if (isMissed) {
            App.switchTurn();
            loadTurn();
            break;
        }
    }

    // unlock
    App.computerPlaying = false;
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function loadResult() {
    if (!App.gameOngoing) {
        document.getElementById('result').style.display = 'block';
        document.getElementById('result').textContent = `${App.winner} player wins!`;

        document.getElementById('restart-btn').style.display = 'block';
    } else {
        document.getElementById('result').style.display = 'none';
        document.getElementById('restart-btn').style.display = 'none';
    }
}

function initializeResetBtn() {
    document.getElementById('restart-btn').addEventListener('click', () => {
        document.getElementById('randomize-ship-placement-btn').style.display = 'block';
        App.initialize();
        loadPage();
    });
}

function loadTurn() {
    if (App.currentTurn === PlayerType.REAL) {
        document.getElementById('player-turn-label').style.color = 'blue';
        document.getElementById('computer-turn-label').style.color = 'black';
    } else {
        document.getElementById('player-turn-label').style.color = 'black';
        document.getElementById('computer-turn-label').style.color = 'blue';
    }
}

function initializeRandomizeBtn() {
    document.getElementById('randomize-ship-placement-btn').addEventListener('click', () => {
        App.createNewRealPlayer();
        loadPage();
    });
}