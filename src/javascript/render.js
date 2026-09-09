import App from "./app";

export default function loadPage() {
    loadBoard(App.getRealArrayGameboard(), "real");
    loadBoard(App.getComputerArrayGameboard(), "computer");
}

function loadBoard(board, player) {
    const tds = document.querySelectorAll(`#${player} td`);
    const board_size = board.length;
    tds.forEach((td, index) => {
        // 1D to 2D mapping
        const x = Math.floor(index / board_size);
        const y = index % board_size;

        const type = board[y][x].getType();
        let display = "o";
        switch(type) {
            case "ship":
                display = "x";

        }
        console.log();

        td.textContent = display;
    });
}