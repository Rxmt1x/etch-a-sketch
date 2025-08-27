const board = document.querySelector('.board'); // 
const slider = document.getElementById('sizeSlider');
const sizeDisplay = document.getElementById('sizeValue');
const clearBtn = document.getElementById('clearBtn');
const eraserBtn = document.getElementById('eraserBtn');
let currentSize = 16;
let isEraser = false;
let mouseDown = false;

function buildGrid(n) {
  board.innerHTML = '';
  board.style.setProperty('--size', n);
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < n * n; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    fragment.appendChild(cell)
   }
    board.appendChild(fragment);
}

buildGrid(currentSize);

document.addEventListener('mousedown', () => (mouseDown = true));
document.addEventListener('mouseup', () => (mouseDown = false));

board.addEventListener('mouseover', (e) => {
  if (!mouseDown) return;
  if (e.target.classList.contains('cell')) {
    if (isEraser) {
      e.target.classList.remove('drawn');
    } else {
      e.target.classList.add('drawn');
    }
  }
});
board.addEventListener('mousedown', (e) => {
  if (e.target.classList.contains('cell')) {
    if (isEraser) {
      e.target.classList.remove('drawn');
    } else {
      e.target.classList.add('drawn');
    }
  }
});

slider.addEventListener('input', (e) => {
  currentSize = e.target.value;
  sizeDisplay.textContent = `${currentSize} x ${currentSize}`;
  buildGrid(currentSize);
});

clearBtn.addEventListener('click', () => {
  buildGrid(currentSize);
});

eraserBtn.addEventListener('click', () => {
  isEraser = !isEraser;
  eraserBtn.classList.toggle('active', isEraser);
});