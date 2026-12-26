function goTo(pageId) {
  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  const target = document.getElementById(pageId);

  if (target) {
    target.classList.add('active');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}

function revealSecret() {
  const message = document.getElementById('secretMessage');

  message.classList.add('show');

  message.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
}

// Floating hearts and stars
const heartContainer = document.getElementById('hearts');

function createHeart() {
  const heart = document.createElement('div');

  const decorations = ['♡', '✦', '💛', '✧', '⭐'];

  heart.className = 'heart';
  heart.innerHTML =
    decorations[Math.floor(Math.random() * decorations.length)];

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration =
    (5 + Math.random() * 6) + 's';

  heart.style.fontSize =
    (12 + Math.random() * 18) + 'px';

  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(createHeart, 700);