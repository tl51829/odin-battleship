import App from "./app";

export default function loadPage() {
    loadBoards();

    initializeBoard("real");
    initializeBoard("computer");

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
        // 1D to 2D mapping
        const x = Math.floor(index / 10);
        const y = index % 10;

        td.addEventListener('click', () => {
            const gameboard = App.getGameboard(player);

            if (App.gameOngoing && App.currentTurn !== player) {
                const isMissed = gameboard.receiveAttack([y, x]);

                if (isMissed) {
                    App.switchTurn();
                }

                if (gameboard.isAllShipSunk()) {
                    App.gameOngoing = false;
                    App.updateWinner(player);
                    loadResult();
                }

                loadBoards();
            }
        });
    });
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
    })
}