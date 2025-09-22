// Breathing Exercise
const breathingCircle = document.getElementById("breathingCircle");
const breathingText = document.getElementById("breathingText");
const startBreathingBtn = document.getElementById("startBreathing");

let breathingInterval;

startBreathingBtn.addEventListener("click", () => {
  let phase = 0; // 0 = inhale, 1 = hold, 2 = exhale
  clearInterval(breathingInterval);

  function updateBreathing() {
    if (phase === 0) {
      breathingText.textContent = "Inhale...";
      breathingCircle.style.transform = "scale(1.5)";
      phase = 1;
    } else if (phase === 1) {
      breathingText.textContent = "Hold...";
      phase = 2;
    } else {
      breathingText.textContent = "Exhale...";
      breathingCircle.style.transform = "scale(1)";
      phase = 0;
    }
  }

  updateBreathing();
  breathingInterval = setInterval(updateBreathing, 4000); // 4s per phase
});

// Meditation Timer
const timerDisplay = document.getElementById("timerDisplay");
const startTimerBtn = document.getElementById("startTimer");

startTimerBtn.addEventListener("click", () => {
  let minutes = parseInt(document.getElementById("minutes").value);
  if (isNaN(minutes) || minutes <= 0) return alert("Enter valid minutes");

  let time = minutes * 60;
  clearInterval(timer);

  timer = setInterval(() => {
    let m = Math.floor(time / 60);
    let s = time % 60;
    timerDisplay.textContent =
      `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    time--;

    if (time < 0) {
      clearInterval(timer);
      timerDisplay.textContent = "Done!";
      incrementSessions();
      alert("Session complete! Well done.");
    }
  }, 1000);
});

// Ambient Sounds
const soundBtn = document.getElementById("toggleSound");
const sound = document.getElementById("natureSound");

soundBtn.addEventListener("click", () => {
  if (sound.paused) {
    sound.play();
    soundBtn.textContent = "Pause Nature Sounds";
  } else {
    sound.pause();
    soundBtn.textContent = "Play Nature Sounds";
  }
});

// Session Tracker with localStorage
const sessionCountEl = document.getElementById("sessionCount");
let sessions = localStorage.getItem("sessionsCompleted") || 0;
sessionCountEl.textContent = `${sessions} sessions completed`;

function incrementSessions() {
  sessions++;
  localStorage.setItem("sessionsCompleted", sessions);
  sessionCountEl.textContent = `${sessions} sessions completed`;
}
// Newsletter subscription
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  newsletterForm.addEventListener("submit", e => {
    e.preventDefault();

    const email = newsletterEmail.value.trim();
    if (!email) return alert("Please enter a valid email.");

    // Save email to localStorage
    let subscribers = JSON.parse(localStorage.getItem("subscribers")) || [];
    subscribers.push(email);
    localStorage.setItem("subscribers", JSON.stringify(subscribers));

    // Confirmation message
    newsletterMsg.classList.remove("hidden");
    newsletterForm.reset();
  });
}

