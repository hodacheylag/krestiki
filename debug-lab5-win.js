const { checkWinner } = require('./src/game');

// ЛР5, рисунок 2: победная диагональ X (комбинация [0, 4, 8]).
const board = [
    'X', 'X', 'O',
    'O', 'X', '',
    'O', '', 'X'
];

const winner = checkWinner(board);

console.log('Поле:');
for (let row = 0; row < 3; row++) {
    const start = row * 3;
    console.log(board.slice(start, start + 3).map((cell) => cell || '.').join(' '));
}
console.log('Победитель:', winner);
