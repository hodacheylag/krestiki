const fs = require('fs');
const path = require('path');

const relativeDir = path.relative(process.cwd(), __dirname) || '.';
const relativeScript = path.relative(process.cwd(), __filename);
const testCommand = relativeDir === '.'
    ? 'npm test'
    : `npm --prefix ${relativeDir} test`;

const STEPS = [
    'no-tests',
    'red-createBoard',
    'green-createBoard',
    'red-makeMove',
    'green-makeMove',
    'red-occupied',
    'green-occupied',
    'red-checkWinner',
    'green-checkWinner',
    'final'
];

const stepName = process.argv[2];

if (!stepName || !STEPS.includes(stepName)) {
    console.error('Укажи шаг:');
    console.error(`  node ${relativeScript} <step>`);
    console.error('Доступные шаги: ' + STEPS.join(', '));
    process.exit(1);
}

const srcDir = path.join(__dirname, 'src');
const testFile = path.join(srcDir, 'game.test.js');

if (stepName === 'no-tests') {
    fs.rmSync(testFile, { force: true });
    console.log(`Файл тестов удалён. Запусти: ${testCommand}`);
    process.exit(0);
}

const snapshot = stepName === 'green-checkWinner' ? 'final' : stepName;
const snapshotDir = path.join(
    __dirname,
    '..',
    'steps',
    'lab2-tdd',
    snapshot,
    'src'
);

for (const fileName of fs.readdirSync(snapshotDir)) {
    fs.copyFileSync(
        path.join(snapshotDir, fileName),
        path.join(srcDir, fileName)
    );
}

console.log(`Шаг "${stepName}" применён. Запусти: ${testCommand}`);
