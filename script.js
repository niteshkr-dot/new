// ELEMENTS
const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");
const startBtn = document.getElementById("startBtn");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");

const giftBtn = document.getElementById("giftBtn");
const giftModal = document.getElementById("giftModal");
const closeModal = document.getElementById("closeModal");
const modalOk = document.getElementById("modalOk");

const themeBtn = document.getElementById("themeBtn");

// OPEN SURPRISE
startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  mainPage.classList.remove("hidden");

  launchConfetti();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// STARS
const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  star.style.opacity = Math.random();
  starsContainer.appendChild(star);
}

// FLOATING HEARTS
function createHeart() {
  const container = document.getElementById("hearts");
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = ["❤️", "💖", "💕", "✨"][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (6 + Math.random() * 5) + "s";

  container.appendChild(heart);

  setTimeout(() => heart.remove(), 11000);
}

setInterval(createHeart, 850);

// CONFETTI
function launchConfetti() {
  const container = document.getElementById("confetti");
  const colors = ["#ffd477", "#ff72b6", "#a77bff", "#ffffff", "#65e6d0"];

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (3 + Math.random() * 4) + "s";
    piece.style.animationDelay = Math.random() * 2 + "s";

    container.appendChild(piece);
    setTimeout(() => piece.remove(), 8000);
  }
}

// NEW YEAR COUNTDOWN
const newYearDate = new Date("2027-01-01T00:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const difference = newYearDate - now;

  const title = document.getElementById("countdownTitle");
  const message = document.getElementById("countdownMessage");

  if (difference <= 0) {
    title.textContent = "The New Year is here! 🎉";
    message.textContent = "Welcome to 2027! Happy New Year! ❤️";

    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// MUSIC PLAYER
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "⏸ Pause Music";
      musicStatus.textContent = "Now playing 🎶";
    } catch (error) {
      musicStatus.textContent = "Music file नहीं मिला। assets/music.mpeg चेक करें।";
    }
  } else {
    music.pause();
    musicBtn.textContent = "▶ Play Music";
    musicStatus.textContent = "Music is paused";
  }
});

music.addEventListener("ended", () => {
  musicBtn.textContent = "▶ Play Music";
  musicStatus.textContent = "Music is paused";
});

music.addEventListener("error", () => {
  musicStatus.textContent = "Music file load नहीं हो पाई। File name और path चेक करें।";
});

// GIFT MODAL
giftBtn.addEventListener("click", () => {
  giftModal.classList.remove("hidden");
  launchConfetti();
});

function closeGift() {
  giftModal.classList.add("hidden");
}

closeModal.addEventListener("click", closeGift);
modalOk.addEventListener("click", closeGift);

giftModal.addEventListener("click", (event) => {
  if (event.target === giftModal) {
    closeGift();
  }
});

// ESC KEY CLOSES MODAL
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeGift();
  }
});

// DAY / NIGHT THEME
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeBtn.textContent = "☀️ Theme";
  } else {
    themeBtn.textContent = "🌙 Theme";
  }
});

// FIREWORKS CANVAS
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;
let particles = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework() {
  const x = Math.random() * width;
  const y = Math.random() * height * 0.55 + 30;
  const colors = ["#ffd477", "#ff72b6", "#a77bff", "#ffffff", "#65e6d0"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 45; i++) {
    const angle = (Math.PI * 2 * i) / 45;
    const speed = 1 + Math.random() * 3.5;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: 1 + Math.random() * 2
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.018;
    particle.alpha -= 0.012;

    ctx.globalAlpha = Math.max(particle.alpha, 0);
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  particles = particles.filter(p => p.alpha > 0);

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// RANDOM FIREWORKS
setInterval(() => {
  if (particles.length < 350) {
    createFirework();
  }
}, 1400);

// Initial celebration
setTimeout(createFirework, 500);
setTimeout(createFirework, 1200);
