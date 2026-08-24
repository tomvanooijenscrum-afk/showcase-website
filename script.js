const rugbyBall = document.getElementById('rugbyBall');
const ballSize = { width: 78, height: 52 };
const position = { x: 110, y: 120 };
const velocity = { x: 2.8, y: 2.2 };
let rotation = -28;

const tileColors = [
  { background: '#e8bd58', text: '#11100e' },
  { background: '#d8dbd5', text: '#11100e' },
  { background: '#272725', text: '#f8f7f3' },
];

const shuffledTileColors = [...tileColors].sort(() => Math.random() - 0.5);
document.querySelectorAll('.project-card').forEach((card, index) => {
  const color = shuffledTileColors[index % shuffledTileColors.length];
  card.style.setProperty('--tile-bg', color.background);
  card.style.setProperty('--tile-color', color.text);
});

function bounceBall() {
  position.x += velocity.x;
  position.y += velocity.y;

  if (position.x <= 0 || position.x + ballSize.width >= window.innerWidth) {
    velocity.x *= -1;
    position.x = Math.max(0, Math.min(position.x, window.innerWidth - ballSize.width));
  }

  if (position.y <= 0 || position.y + ballSize.height >= window.innerHeight) {
    velocity.y *= -1;
    position.y = Math.max(0, Math.min(position.y, window.innerHeight - ballSize.height));
  }

  rotation += velocity.x * 1.4;
  rugbyBall.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) rotate(${rotation}deg)`;
  requestAnimationFrame(bounceBall);
}

rugbyBall.addEventListener('click', (event) => {
  velocity.x = (Math.random() > 0.5 ? 1 : -1) * (3.8 + Math.random() * 2);
  velocity.y = (Math.random() > 0.5 ? 1 : -1) * (3.2 + Math.random() * 2);
  rugbyBall.classList.add('is-hit');

  const message = document.createElement('span');
  message.className = 'try-message';
  message.textContent = 'Try!';
  message.style.left = `${event.clientX}px`;
  message.style.top = `${event.clientY}px`;
  document.body.append(message);

  window.setTimeout(() => rugbyBall.classList.remove('is-hit'), 180);
  window.setTimeout(() => message.remove(), 700);
});

bounceBall();
