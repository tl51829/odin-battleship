import App from "./app";

export default function loadPage() {
    loadBoards();

    initializeBoard(App.getRealGameboard(), "real");
    initializeBoard(App.getComputerGameboard(), "computer");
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

function initializeBoard(gameboard, player) {
    const tds = document.querySelectorAll(`#${player} td`);
    const board = gameboard.getGameboard();
    const board_size = board.length;
    tds.forEach((td, index) => {
        // 1D to 2D mapping
        const x = Math.floor(index / board_size);
        const y = index % board_size;

        td.addEventListener('click', () => {
            if (App.currentTurn == player) {
                const isMissed = gameboard.receiveAttack([y, x]);

                if (isMissed) {
                    App.switchTurn();
                }

                loadBoards();
            }
        });
    });
}