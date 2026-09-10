import App from "./app";

export default function loadPage() {
    loadBoards();

    // initializeBoard("real");
    initializeBoard("computer");

    loadTurn();

    loadResult();

    initializeResetBtn();
}

function loadBoards() {
    loadBoard(App.getRealPrettyGameboard(), "real");
    loadBoard(App.getComputerPrettyGameboard(), "computer");
}

function loadBoard(board, player) {
    const tds = document.querySelectorAll(`#${player} td`);
    const board_size = board.length;
    tds.forEach((td, index) => {
        // 1D to 2D mapping
        const x = Math.floor(index / board_size);
        const y = index % board_size;

        td.textContent = board[y][x];
    });
}

function initializeBoard(player) {
    const tds = document.querySelectorAll(`#${player} td`);

    tds.forEach((td, index) => {
        const x = Math.floor(index / 10);
        const y = index % 10;

        td.addEventListener('click', async () => {
            // Ignore clicks while computer is playing
            if (App.computerPlaying) {
                return;
            }

            // Only allow player to attack computer board
            if (!App.gameOngoing || App.currentTurn !== "real") {
                return;
            }

            const gameboard = App.getGameboard(player);
            const isMissed = gameboard.receiveAttack([y, x]);

            if (gameboard.isAllShipSunk()) {
                App.gameOngoing = false;
                App.updateWinner(player);

                loadBoards();
                loadResult();

                return;
            }

            loadBoards();

            // Player missed → computer's turn
            if (isMissed) {
                App.switchTurn();
                loadTurn();

                await computerTurn();
            }
        });
    });
}

async function computerTurn() {
    // Lock immediately
    App.computerPlaying = true;

    while (App.gameOngoing && App.currentTurn === "computer") {
        await wait(2000);

        const isMissed = App.playComputerTurn();

        loadBoards();
        loadResult();
        loadTurn();

        if (App.getGameboard("real").isAllShipSunk()) {
            App.gameOngoing = false;
            App.updateWinner("real");

            loadBoards();
            loadResult();

            return;
        }

        if (!App.gameOngoing) {
            break;
        }

        if (isMissed) {
            App.switchTurn();
            loadTurn();
            break;
        }
    }

    App.computerPlaying = false;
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
        App.initialize();
        loadBoards();
        loadResult();
        loadTurn();
    })
}

function loadTurn() {
    if (App.currentTurn == "computer") {
        document.getElementById('player-turn-label').style.color = 'blue';
        document.getElementById('computer-turn-label').style.color = 'black';
    } else {
        document.getElementById('player-turn-label').style.color = 'black';
        document.getElementById('computer-turn-label').style.color = 'blue';
    }
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}