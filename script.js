const envelope = document.getElementById('openLetter');
const cardView = document.getElementById('cardView');
const closeCard = document.getElementById('closeCard');
const hint = document.getElementById('hint');
const confetti = document.getElementById('confetti');
let revealTimer;

function celebrate() {
  const colors = ['#e87991', '#f3c969', '#a9c6a0', '#b998d0', '#f49d75'];
  for (let i = 0; i < 55; i += 1) {
    const piece = document.createElement('i');
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    piece.style.animationDelay = `${Math.random() * 1.1}s`;
    confetti.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

function openCard() {
  if (envelope.classList.contains('open')) return;
  envelope.classList.add('open');
  envelope.setAttribute('aria-expanded', 'true');
  hint.textContent = 'Opening your birthday letter…';
  revealTimer = window.setTimeout(() => {
    cardView.classList.add('show');
    cardView.setAttribute('aria-hidden', 'false');
    document.body.classList.add('card-open');
    closeCard.focus();
    celebrate();
  }, 380);
}

function closeBirthdayCard() {
  window.clearTimeout(revealTimer);
  cardView.classList.remove('show');
  cardView.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('card-open');
  envelope.classList.remove('open');
  envelope.setAttribute('aria-expanded', 'false');
  hint.textContent = 'Tap the letter cover to open your birthday card';
  envelope.focus();
}

envelope.addEventListener('click', openCard);
closeCard.addEventListener('click', closeBirthdayCard);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && cardView.classList.contains('show')) {
    closeBirthdayCard();
  }
});
