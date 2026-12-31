const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");
const openBtn = document.getElementById("openBtn");
const gift = document.getElementById("gift");
const giftText = document.getElementById("giftText");
const audio = document.getElementById("audio");
const musicBtn = document.getElementById("musicBtn");
const modal = document.getElementById("surpriseModal");

// Star animation
const stars = document.getElementById("stars");

for (let i = 0; i < 80; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = "✦";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.fontSize = (Math.random() * 8 + 5) + "px";
    stars.appendChild(star);
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = ["💗", "💕", "💖", "✨"][
        Math.floor(Math.random() * 4)
    ];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (Math.random() * 18 + 12) + "px";
    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 700);

// Open website
openBtn.addEventListener("click", () => {
    intro.classList.add("hidden");
    surprise.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Gift surprise
function openGift() {
    if (gift.classList.contains("opened")) return;

    gift.classList.add("opened");
    giftText.textContent = "Your surprise is ready! 💝";

    setTimeout(() => {
        modal.classList.remove("hidden");
    }, 500);
}

gift.addEventListener("click", openGift);

gift.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGift();
    }
});

// Close gift message
document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.add("hidden");
});

// Music player
musicBtn.addEventListener("click", async () => {
    try {
        if (audio.paused) {
            await audio.play();
            musicBtn.textContent = "⏸ Pause Music";
        } else {
            audio.pause();
            musicBtn.textContent = "▶ Play Music";
        }
    } catch (error) {
        musicBtn.textContent = "Music file not found!";
        console.error("Music error:", error);
    }
});