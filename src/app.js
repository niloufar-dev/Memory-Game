const game = document.querySelector('.card');
const reset = document.querySelector('.reset');
const again = document.querySelector('.again');
const win = document.querySelector('.win');
const over = document.querySelector('.lost');
const winagain = document.querySelector('.winagain');
const music = document.querySelector('.music');
const sound = document.querySelector('.sound');
const mute = document.querySelector('.mute');
const matchsound = document.querySelector('.matchsound');
const winsound = document.querySelector('.winsound');
const loosesound = document.querySelector('.loosesound');

document.body.addEventListener(
  'click',
  () => {
    music.volume = 0.1;
    music.play();
  },
  { once: true }
);

let cards = [
  "🍎", "🍌", "🍇", "🍓",
  "🍉", "🍍", "🥝", "🍒",
  "🍎", "🍌", "🍇", "🍓",
  "🍉", "🍍", "🥝", "🍒"
];

let firstCard = null;
let secondCard = null;
let lockboard = false;
let matchedcard = 0;
let movescard = 0;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function updatecount() {
  const match = document.querySelector('.match');
  if (match) {
    match.textContent = `${matchedcard}`;
  }
}

function moves() {
  const movesDisplay = document.querySelector('.move');
  if (movesDisplay) {
    movesDisplay.textContent = `${movescard}`;
  }
}

function gameover() {
  if (movescard === 0 && matchedcard < 8) {
    if (over) {
      over.classList.remove('hidden');
      over.classList.remove('scale-0');
      over.classList.add('scale-100');
      music.pause();
      music.currentTime = 0;
      loosesound.play();
    }
  }
}

function wingame() {
  if (matchedcard === 8) {
    
        win.classList.remove('hidden');
      win.classList.remove('scale-0');
      win.classList.add('scale-100');

      music.pause();
      music.currentTime = 0;
      winsound.play();
    
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockboard = false;
}

function flipcard(cardElement) {
  if (
    lockboard ||
    cardElement.classList.contains('matched') ||
    matchedcard === 8 ||
    (movescard === 0 && matchedcard < 8)
  ) {
    return;
  }

  const front = cardElement.querySelector('.card-front');
  const back = cardElement.querySelector('.card-back');

  if (!front || !back) return;

  front.classList.add('hidden');
  back.classList.remove('hidden');

  if (!firstCard) {
    firstCard = cardElement;
    return;
  }

  if (cardElement === firstCard) return;

  secondCard = cardElement;
  lockboard = true;

  movescard--;
  moves();

  checkMatch();

  if (matchedcard < 8) {
    gameover();
  }
}

function checkMatch() {
  const isMatch = firstCard.dataset.card === secondCard.dataset.card;

  if (isMatch) {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    matchedcard++;
    matchsound.play();
    updatecount();
    wingame();
    resetTurn();
  } else {
    if (matchedcard < 8 && movescard > 0) {
      setTimeout(() => {
        unflipCards();
      }, 1000);
    } else {
      resetTurn();
    }
  }
}

function unflipCards() {
  const firstFront = firstCard.querySelector('.card-front');
  const firstBack = firstCard.querySelector('.card-back');
  const secondFront = secondCard.querySelector('.card-front');
  const secondBack = secondCard.querySelector('.card-back');

  if (!firstFront || !firstBack || !secondFront || !secondBack) return;

  firstFront.classList.remove('hidden');
  firstBack.classList.add('hidden');

  secondFront.classList.remove('hidden');
  secondBack.classList.add('hidden');

  resetTurn();
}

function startgame() {
  if (!game) return;

  game.innerHTML = '';
  music.volume = 0.1;

  firstCard = null;
  secondCard = null;
  lockboard = false;
  matchedcard = 0;
  movescard = 22;

  moves();
  updatecount();

  if (win) {
      win.classList.add('hidden');
    win.classList.remove('scale-100');
    win.classList.add('scale-0');
  }

  if (over) {
    over.classList.add('hidden');
    over.classList.remove('scale-100');
    over.classList.add('scale-0');
  }

  shuffleArray(cards);

  cards.forEach((card) => {
    const div = document.createElement('div');

    div.className =
      "flex justify-center items-center text-4xl relative cursor-pointer rounded-xl aspect-square";

    div.dataset.card = card;

    div.innerHTML = `
      <div class="card-front absolute inset-0 flex items-center justify-center bg-gray-700 rounded-xl">
        <img src="./image/images.jpg" alt="" class="w-full h-full object-cover rounded-3xl">
      </div>

      <div class="card-back absolute inset-0 flex items-center justify-center bg-[#5b669ec7] rounded-xl hidden grad">
        ${card}
      </div>
    `;

    div.addEventListener('click', () => flipcard(div));
    game.appendChild(div);
  });
}

if (reset) {
  reset.addEventListener('click', () => {
    startgame();
    music.pause();
    music.currentTime = 0;
    music.volume = 0.1;
    music.play();
  });
}

function play() {
  if (again) {
    again.style.transform = 'scale(0.8)';

    setTimeout(() => {
      startgame();
      music.currentTime = 0;
      music.play();
      again.style.transform = 'scale(1)';
    }, 500);
  }

  if (winagain) {
    winagain.style.transform = 'scale(0.8)';

    setTimeout(() => {
      startgame();
      music.currentTime = 0;
      music.play();
      winagain.style.transform = 'scale(1)';
    }, 500);
  }
}

if (again) {
  again.addEventListener('click', play);
}

if (winagain) {
  winagain.addEventListener('click', play);
}

sound.addEventListener('click', () => {
  if (music.muted) {
    music.muted = false;
    sound.innerHTML = `<img src="./image/erasebg-transformed (1).png" alt="" class="w-full">`;
  } else {
    music.muted = true;
    sound.innerHTML = `<img src="./image/erasebg-transformed.png" alt="">`;
  }
});

startgame();