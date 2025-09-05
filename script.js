const grid = document.getElementById('grid');
const timerDisplay = document.getElementById('timer');
const result = document.getElementById('result');
const startBtn = document.getElementById('startBtn');

const GRID_SIZE = 5; // 5x5 grid
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;

let numbers = [];
let nextNumber = 1;
let startTime = null;
let timerInterval = null;
let gameActive = false;

function shuffle(array) {
  // Fisher–Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function renderGrid() {
  grid.innerHTML = '';
  numbers = [];
  for (let i = 1; i <= TOTAL_CELLS; i++) numbers.push(i);
  shuffle(numbers);

  numbers.forEach(num => {
    const btn = document.createElement('button');
    btn.className = 'cell';
    btn.textContent = num;
    btn.addEventListener('click', () => cellClick(btn, num));
    grid.appendChild(btn);
  });
}

function cellClick(btn, num) {
  if (!gameActive) return;

  if (num === nextNumber) {
    btn.classList.add('clicked');
    btn.disabled = true;
    if (nextNumber === 1) startTimer();
    nextNumber++;
    if (nextNumber > TOTAL_CELLS) finishGame();
  }
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(updateTimer, 50);
}

function updateTimer() {
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  timerDisplay.textContent = `Time: ${elapsed} s`;
}

function stopTimer() {
  clearInterval(timerInterval);
  updateTimer();
}

function finishGame() {
  gameActive = false;
  stopTimer();
  const finalTime = ((Date.now() - startTime) / 1000).toFixed(2);
  result.textContent = `🎉 Finished in ${finalTime} seconds!`;
}

function startGame() {
  renderGrid();
  nextNumber = 1;
  result.textContent = '';
  timerDisplay.textContent = 'Time: 0.00 s';
  if (timerInterval) clearInterval(timerInterval);
  startTime = null;
  gameActive = true;
}

startBtn.addEventListener('click', startGame);

// Initialize with grid but not active
renderGrid();