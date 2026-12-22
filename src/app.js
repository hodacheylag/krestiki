const {
    createBoard,
    makeMove,
    checkWinner
} = require('./game');

const cells = document.querySelectorAll('.cell');
const message = document.querySelector('#message');
const restartButton = document.querySelector('#restart');

let board = createBoard();
let currentPlayer = 'X';
let finished = false;

function setMessage(text) {
    message.textContent = text;
}

function paintCell(cell, player) {
    cell.textContent = player;
    cell.classList.add(player === 'X' ? 'cell--x' : 'cell--o');
}

cells.forEach((cell) => {
    cell.addEventListener('click', () => {
        if (finished) {
            return;
        }

        const index = Number(cell.dataset.index);

        try {
            board = makeMove(board, index, currentPlayer);
            paintCell(cell, currentPlayer);

            const winner = checkWinner(board);

            if (winner) {
                setMessage(`Победитель: ${winner}`);
                finished = true;
                return;
            }

            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            setMessage(`Ход игрока: ${currentPlayer}`);
        } catch (error) {
            setMessage(error.message);
        }
    });
});

restartButton.addEventListener('click', () => {
    board = createBoard();
    currentPlayer = 'X';
    finished = false;

    cells.forEach((cell) => {
        cell.textContent = '';
        cell.classList.remove('cell--x', 'cell--o');
    });

    setMessage('Ход игрока: X');
});
