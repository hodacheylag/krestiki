const { checkWinner } = require('./src/game');

// ЛР5, рисунок 3: выигрышной комбинации нет, ожидаемый результат — null.
const board = [
    'X', 'O', 'X',
    'X', 'O', 'O',
    'O', 'X', 'X'
];

const winner = checkWinner(board);

console.log('Поле:');
for (let row = 0; row < 3; row++) {
    const start = row * 3;
    console.log(board.slice(start, start + 3).map((cell) => cell || '.').join(' '));
}
console.log('Победитель:', winner);
