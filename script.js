
const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const musicStatus = document.getElementById("musicStatus");
const volume = document.getElementById("volume");

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

// Music player
song.volume = Number(volume.value);

playBtn.addEventListener("click", async () => {
  if (song.paused) {
    musicStatus.textContent = "Loading music...";

    try {
      await song.play();
      playBtn.textContent = "⏸ Pause Music";
      musicStatus.textContent = "Enjoy the music! 🎶";
    } catch (error) {
      console.error("Music playback error:", error);
      musicStatus.textContent =
        "Music could not play. Check your MP3 file and folder.";
    }
  } else {
    song.pause();
    playBtn.textContent = "▶ Play Music";
    musicStatus.textContent = "Music paused.";
  }
});

// Update button when music ends
song.addEventListener("ended", () => {
  playBtn.textContent = "▶ Play Music";
  musicStatus.textContent = "Music finished. Play again? 🌸";
});

// Display audio errors
song.addEventListener("error", () => {
  musicStatus.textContent =
    "Unable to load music. Check music/ilahi.mp3.";
  console.error("Audio error:", song.error);
});

// Volume control
volume.addEventListener("input", () => {
  song.volume = Number(volume.value);
});

// Surprise message
surpriseBtn.addEventListener("click", () => {
  surpriseMessage.classList.toggle("hidden");

  if (surpriseMessage.classList.contains("hidden")) {
    surpriseBtn.textContent = "Open Your Surprise 💗";
  } else {
    surpriseBtn.textContent = "Close Surprise ✨";
    surpriseMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");

  heart.className = "floating-heart";
  heart.textContent = ["💗", "💕", "🌸", "✨", "🦋"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (4 + Math.random() * 4) + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 900);
