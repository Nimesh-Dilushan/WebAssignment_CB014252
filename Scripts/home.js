// === Rotating slogans ===
const slogans = [
  "Eat well. Move daily. Breathe deeply.",
  "Small habits, big results.",
  "Fuel with real food, thrive with routine.",
  "Strong body, calm mind."
];

let sloganIndex = 0;
let sloganInterval;
let paused = false;

function showNextSlogan() {
  const el = document.getElementById("slogan");
  if (!el) return;
  sloganIndex = (sloganIndex + 1) % slogans.length;
  el.textContent = slogans[sloganIndex];
}

function startSlogans() {
  sloganInterval = setInterval(showNextSlogan, 4000);
}

function toggleSlogans() {
  const btn = document.getElementById("sloganPause");
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (paused) {
      startSlogans();
      btn.textContent = "Pause";
    } else {
      clearInterval(sloganInterval);
      btn.textContent = "Resume";
    }
    paused = !paused;
  });
}

// === Daily Tip ===
const tips = [
  "Drink 300–500 ml of water first thing in the morning.",
  "Aim for 7–9 hours of sleep for recovery.",
  "Fill half your plate with colorful veggies.",
  "Walk 10 minutes after meals to aid digestion.",
  "Protein with every meal supports satiety."
];

function dayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = (date - start) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function showDailyTip() {
  const el = document.getElementById("dailyTip");
  if (!el) return;
  const idx = dayOfYear() % tips.length;
  el.textContent = tips[idx];
}



// === Footer year ===
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

// === Init on page load ===
document.addEventListener("DOMContentLoaded", () => {
  startSlogans();
  toggleSlogans();
  showDailyTip();
  initNewsletter();
  setYear();
});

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

