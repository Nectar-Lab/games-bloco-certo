// BlocoCerto Origami - Web Edition JS Game Engine

const ALL_BLOCKS = [
  ["Badlands_Grass.png", 3], ["Dirt.png", 3], ["Dirt_Path.png", 3], ["Farmland.png", 3], ["Farmland_Wet.png", 3],
  ["Grass.png", 3], ["Grass_Block.png", 3], ["Grass_Dirt_Block.png", 3], ["Mycelium.png", 3], ["Podzol.png", 3],
  ["Red_Sand.png", 3], ["Sand.png", 3], ["Snowy_Grass.png", 3], ["Snowy_Grass_Block.png", 3], ["Snowy_Beach_Grass_Block.png", 3],
  ["Snow_Block.png", 3],
  ["Acacia_Log.png", 2], ["Acacia_Planks.png", 2], ["Bamboo.png", 2], ["Bamboo_Left.png", 2], ["Bamboo_Right.png", 2],
  ["Birch_Log.png", 2], ["Birch_Log_Left.png", 2], ["Birch_Log_Right.png", 2], ["Birch_Planks.png", 2], ["Cherry_Log.png", 2],
  ["Cherry_Planks.png", 2], ["Crimson_Planks.png", 2], ["Dark_Oak_Log.png", 2], ["Dark_Oak_Planks.png", 2],
  ["Jungle_Log.png", 2], ["Jungle_Planks.png", 2], ["Mangrove_Log.png", 2], ["Mangrove_Planks.png", 2], ["Oak_Log.png", 2],
  ["Oak_Log_Left.png", 2], ["Oak_Log_Right.png", 2], ["Oak_Planks.png", 2], ["Some_Log_Left.png", 2], ["Some_Log_Right.png", 2],
  ["Spruce_Log.png", 2], ["Spruce_Log_Left.png", 2], ["Spruce_Log_Right.png", 2], ["Spruce_Planks.png", 2],
  ["Stripped_Acacia_Log.png", 2], ["Stripped_Cherry_Log.png", 2], ["Stripped_Crimson_Log.png", 2],
  ["Stripped_Dark_Oak_Log.png", 2], ["Stripped_Jungle_Log.png", 2], ["Stripped_Mangrove_Log.png", 2],
  ["Stripped_Oak_Log.png", 2], ["Stripped_Spruce_Log.png", 2], ["Stripped_Warped_Stem.png", 2], ["Warped_Planks.png", 2],
  ["Block_of_Amethyst.png", 1], ["Block_of_Diamond.png", 1], ["Block_of_Gold.png", 1], ["Block_of_Lapis_Lazuli.png", 1],
  ["Block_of_Netherite.png", 1], ["Block_of_Raw_Copper.png", 1], ["Block_of_Raw_Gold.png", 1], ["Block_of_Redstone.png", 1],
  ["Bricks.png", 1], ["Coal_Ore.png", 1], ["Cobblestone.png", 1], ["Copper_Block.png", 1], ["Copper_Ore.png", 1],
  ["Cracked_Deepslate_Brick.png", 1], ["Cracked_Stone_Brick.png", 1], ["Cut_Copper.png", 1], ["Deepslate.png", 1],
  ["Deepslate_Bricks.png", 1], ["Diamond_Ore.png", 1], ["Double_Stone_Slab.png", 1], ["Emerald_Ore.png", 1],
  ["End_Stone_Bricks.png", 1], ["Exposed_Cut_Copper.png", 1], ["Gold_Ore.png", 1], ["Iron_Ore.png", 1],
  ["Lapis_Lazuli_Ore.png", 1], ["Mossy_Cobblestone.png", 1], ["Mossy_Stone_Brick.png", 1], ["Polished_Andesite.png", 1],
  ["Polished_Blackstone_Brick.png", 1], ["Polished_Deepslate.png", 1], ["Polished_Diorite.png", 1],
  ["Quartz_Bricks_JE2.png", 1], ["Redstone_Ore.png", 1], ["Smooth_Stone.png", 1], ["Stone.png", 1], ["Stone_Brick.png", 1],
  ["Weathered_Cut_Copper.png", 1]
];

// Sound Synthesizer via Web Audio API
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'hit') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } else if (type === 'error') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, audioCtx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.2);
  } else if (type === 'select') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  } else if (type === 'victory') {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.connect(g);
      g.connect(audioCtx.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.12);
      g.gain.setValueAtTime(0.2, audioCtx.currentTime + i * 0.12);
      g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.12 + 0.2);
      o.start(audioCtx.currentTime + i * 0.12);
      o.stop(audioCtx.currentTime + i * 0.12 + 0.2);
    });
  }
}

// Game State
let currentBoard = []; // 42 items selected for this game
let activeBlocks = []; // indices of unremoved blocks
let currentTargetIndex = -1; // index in currentBoard
let selectedTool = null;
let lives = 3;
let hits = 0;
let blockErrors = 0;
let toolErrors = 0;
let secondsElapsed = 0;
let timerInterval = null;
let isPaused = false;

// DOM Elements
const screens = {
  start: document.getElementById('start-screen'),
  game: document.getElementById('game-screen'),
  info: document.getElementById('info-screen')
};

const modals = {
  pause: document.getElementById('pause-modal'),
  victory: document.getElementById('victory-modal'),
  gameover: document.getElementById('gameover-modal')
};

const boardElem = document.getElementById('board');
const targetImgElem = document.getElementById('target-block-img');
const livesCountElem = document.getElementById('lives-count');
const scoreCountElem = document.getElementById('score-count');
const gameTimerElem = document.getElementById('game-timer');
const toastElem = document.getElementById('toast');
const toolBtns = document.querySelectorAll('.tool-btn');

// Show Screen Helper
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

function showModal(name) {
  if (name) {
    modals[name].classList.remove('hidden');
  } else {
    Object.values(modals).forEach(m => m.classList.add('hidden'));
  }
}

function showToast(msg, type = 'error') {
  toastElem.textContent = msg;
  toastElem.className = `toast ${type}`;
  setTimeout(() => {
    toastElem.classList.add('hidden');
  }, 2000);
}

// Start Game
function initGame() {
  lives = 3;
  hits = 0;
  blockErrors = 0;
  toolErrors = 0;
  secondsElapsed = 0;
  selectedTool = null;
  isPaused = false;

  livesCountElem.textContent = lives;
  scoreCountElem.textContent = hits;
  gameTimerElem.textContent = '00:00';
  
  toolBtns.forEach(btn => btn.classList.remove('selected'));

  // Pick 42 unique random blocks from ALL_BLOCKS
  const shuffled = [...ALL_BLOCKS].sort(() => 0.5 - Math.random());
  currentBoard = shuffled.slice(0, 42);
  activeBlocks = Array.from({ length: 42 }, (_, i) => i);

  renderBoard();
  pickNextTarget();
  startTimer();

  showModal(null);
  showScreen('game');
}

// Render Board Grid
function renderBoard() {
  boardElem.innerHTML = '';
  currentBoard.forEach((block, idx) => {
    const cell = document.createElement('div');
    cell.className = 'block-cell';
    cell.dataset.index = idx;

    const img = document.createElement('img');
    img.src = `images/Blocks/${block[0]}`;
    img.alt = block[0];

    cell.appendChild(img);
    cell.addEventListener('click', () => handleBlockClick(idx));
    boardElem.appendChild(cell);
  });
}

// Pick Next Target Block
function pickNextTarget() {
  if (activeBlocks.length === 0) {
    handleVictory();
    return;
  }
  const randIdx = Math.floor(Math.random() * activeBlocks.length);
  currentTargetIndex = activeBlocks[randIdx];
  const targetBlock = currentBoard[currentTargetIndex];
  targetImgElem.src = `images/Blocks/${targetBlock[0]}`;
}

// Handle Tool Click
toolBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    playSound('select');
    toolBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedTool = parseInt(btn.dataset.tool);
  });
});

// Handle Block Click
function handleBlockClick(index) {
  if (isPaused) return;

  if (!selectedTool) {
    playSound('error');
    showToast('⚠️ Escolha uma ferramenta primeiro!', 'error');
    return;
  }

  const targetBlock = currentBoard[currentTargetIndex];
  const clickedBlock = currentBoard[index];
  const requiredTool = targetBlock[1];

  // 1. Check Tool
  if (selectedTool !== requiredTool) {
    playSound('error');
    toolErrors++;
    decreaseLives();
    showToast('❌ Ferramenta incorreta para este tipo de bloco!', 'error');
    return;
  }

  // 2. Check Block
  if (index !== currentTargetIndex) {
    playSound('error');
    blockErrors++;
    decreaseLives();
    showToast('❌ Bloco incorreto! Procure a imagem idêntica.', 'error');
    return;
  }

  // HIT!
  playSound('hit');
  hits++;
  scoreCountElem.textContent = hits;

  // Mark cell as removed
  activeBlocks = activeBlocks.filter(i => i !== index);
  const cell = boardElem.children[index];
  cell.classList.add('removed');

  showToast('✨ Excelente! Bloco removido.', 'success');

  // Next block
  pickNextTarget();
}

// Decrease Lives
function decreaseLives() {
  lives--;
  livesCountElem.textContent = lives;
  if (lives <= 0) {
    handleGameOver();
  }
}

// Timer
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!isPaused) {
      secondsElapsed++;
      const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
      const secs = String(secondsElapsed % 60).padStart(2, '0');
      gameTimerElem.textContent = `${mins}:${secs}`;
    }
  }, 1000);
}

// Handle Victory
function handleVictory() {
  clearInterval(timerInterval);
  playSound('victory');

  const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
  const secs = String(secondsElapsed % 60).padStart(2, '0');
  document.getElementById('final-time').textContent = `${mins}:${secs}`;
  document.getElementById('final-hits').textContent = hits;
  document.getElementById('final-block-errors').textContent = blockErrors;
  document.getElementById('final-tool-errors').textContent = toolErrors;

  const totalAttempts = hits + blockErrors + toolErrors;
  const accuracy = totalAttempts > 0 ? Math.round((hits / totalAttempts) * 100) : 100;
  document.getElementById('final-accuracy').textContent = `${accuracy}%`;

  showModal('victory');
}

// Handle Game Over
function handleGameOver() {
  clearInterval(timerInterval);
  playSound('error');
  showModal('gameover');
}

// Event Listeners
document.getElementById('btn-play').addEventListener('click', () => {
  playSound('select');
  initGame();
});

document.getElementById('btn-info').addEventListener('click', () => {
  playSound('select');
  showScreen('info');
});

document.getElementById('btn-info-back').addEventListener('click', () => {
  playSound('select');
  showScreen('start');
});

document.getElementById('btn-pause').addEventListener('click', () => {
  playSound('select');
  isPaused = true;
  showModal('pause');
});

document.getElementById('btn-resume').addEventListener('click', () => {
  playSound('select');
  isPaused = false;
  showModal(null);
});

document.getElementById('btn-restart').addEventListener('click', () => {
  playSound('select');
  initGame();
});

document.getElementById('btn-quit').addEventListener('click', () => {
  playSound('select');
  clearInterval(timerInterval);
  showModal(null);
  showScreen('start');
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  playSound('select');
  initGame();
});

document.getElementById('btn-victory-home').addEventListener('click', () => {
  playSound('select');
  showScreen('start');
});

document.getElementById('btn-retry').addEventListener('click', () => {
  playSound('select');
  initGame();
});

document.getElementById('btn-gameover-home').addEventListener('click', () => {
  playSound('select');
  showScreen('start');
});
