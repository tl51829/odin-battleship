import App from "./app";

export default function loadPage() {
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