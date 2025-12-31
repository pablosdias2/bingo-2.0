// =====================
// CONFIGURAÇÃO
// =====================
const bingoSound = new Audio('sounds/bingo.mp3');
bingoSound.volume = 0.7;

var limite = 90;
var nums = [];
var finalizado = false;

// =====================
// ELEMENTOS
// =====================
var title = document.getElementById('title');
var lastNumP = document.getElementById('lastNum');
var numsP = document.getElementById('nums');

// =====================
// CRIA TABULEIRO 1–90
// =====================
document.addEventListener('DOMContentLoaded', () => {
  var bingoBoard = document.getElementById('bingoBoard');
  if (!bingoBoard) return;

  for (let i = 1; i <= limite; i++) {
    const div = document.createElement('div');
    div.classList.add('bingo-number');
    div.id = `num-${i}`;
    div.innerText = i;
    bingoBoard.appendChild(div);
  }
});


// =====================
// FUNÇÕES
// =====================
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function newNum() {
  if (finalizado) return;

  let newNumber = randomInt(1, limite);

  if (nums.includes(newNumber)) {
    return newNum();
  }

  nums.push(newNumber);
  setTimeout(() => {
  falarNumero(newNumber);
}, 500);


 bingoSound.currentTime = 0;
 bingoSound.play();

  // Atualiza último número
  lastNumP.innerHTML = `<h1>Sorteado</h1><p>${newNumber}</p>`;

  // Marca no tabuleiro
  const numDiv = document.getElementById(`num-${newNumber}`);
if (numDiv) {
  numDiv.classList.remove('active');
  void numDiv.offsetWidth; // força reflow
  numDiv.classList.add('active');
}

  // Lista números sorteados
  numsP.innerHTML = nums.slice().reverse().join(', ');

  // Finaliza jogo
  if (nums.length === limite) {
    title.innerHTML = 'Bingo! - Finalizado';
    finalizado = true;
  }
}

// =====================
// ATALHO TECLADO
// =====================
document.addEventListener('keyup', (event) => {
  if (event.key === 'Enter') {
    newNum();
  }
});

// =====================
// RESET
// =====================
function reset() {
  location.reload();
}

function falarNumero(numero) {
  if (!('speechSynthesis' in window)) return;

  const msg = new SpeechSynthesisUtterance();

  msg.text = `Número ${numero}`;
  msg.lang = 'pt-BR';
  msg.rate = 0.9;   // velocidade
  msg.pitch = 1.1; // tom
  msg.volume = 1;

  window.speechSynthesis.cancel(); // cancela fala anterior
  window.speechSynthesis.speak(msg);
}

function repeatLast() {
  if (nums.length === 0) return;
  falarNumero(nums[nums.length - 1]);
}

function repeatAll() {
  if (nums.length === 0) return;

  let i = nums.length - 1;

  function falarProximo() {
    if (i < 0) return;
    falarNumero(nums[i]);
    i--;
    setTimeout(falarProximo, 2400);
  }

  falarProximo();
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}
