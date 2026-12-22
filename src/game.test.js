const { createBoard, makeMove, checkWinner } = require('./game');

describe('Логика «Крестиков-ноликов»', () => {
    test('createBoard() создаёт поле из 9 пустых клеток', () => {
        const board = createBoard();

        expect(board).toEqual([
            '', '', '',
            '', '', '',
            '', '', ''
        ]);
    });

    test('makeMove() ставит символ игрока в выбранную клетку', () => {
        const board = createBoard();

        const newBoard = makeMove(board, 0, 'X');

        expect(newBoard[0]).toBe('X');
    });

    test('makeMove() не разрешает ход в занятую клетку', () => {
        const board = createBoard();

        const boardAfterFirstMove = makeMove(board, 0, 'X');

        expect(() => makeMove(boardAfterFirstMove, 0, 'O')).toThrow('Клетка уже занята');
    });

    test('checkWinner() определяет победителя по верхней строке', () => {
        const board = [
            'X', 'X', 'X',
            'O', 'O', '',
            '', '', ''
        ];

        expect(checkWinner(board)).toBe('X');
    });
});
