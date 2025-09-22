const workoutData = {
  arms: {
    none: ["Push-ups", "Tricep Dips", "Arm Circles"],
    dumbbells: ["Bicep Curls", "Shoulder Press", "Lateral Raises"],
    resistance: ["Band Curls", "Band Pull Aparts", "Overhead Band Press"]
  },
  legs: {
    none: ["Squats", "Lunges", "Glute Bridges"],
    dumbbells: ["Goblet Squats", "Deadlifts", "Step-ups"],
    resistance: ["Band Squats", "Monster Walks", "Glute Kickbacks"]
  },
  full: {
    none: ["Burpees", "Mountain Climbers", "Jumping Jacks"],
    dumbbells: ["Thrusters", "Renegade Rows", "Clean & Press"],
    resistance: ["Band Burpees", "Band Rows", "Band Thrusters"]
  },
  core: {
    none: ["Sit-ups", "Plank", "Bicycle Crunches"],
    dumbbells: ["Russian Twists", "Weighted Sit-ups", "Side Bends"],
    resistance: ["Band Pallof Press", "Band Crunches", "Band Side Plank"]
  }
};

const form = document.getElementById("workoutForm");
const workoutPlan = document.getElementById("workoutPlan");
const exerciseList = document.getElementById("exerciseList");
const startTimerBtn = document.getElementById("startTimer");
const timerDisplay = document.getElementById("timerDisplay");

form.addEventListener("submit", e => {
  e.preventDefault();

  const bodyPart = document.getElementById("bodyPart").value;
  const equipment = document.getElementById("equipment").value;

  // Pick 3 random exercises
  const exercises = workoutData[bodyPart][equipment];
  const selected = [];
  while (selected.length < 3) {
    const random = exercises[Math.floor(Math.random() * exercises.length)];
    if (!selected.includes(random)) selected.push(random);
  }

  // Display workout
  exerciseList.innerHTML = "";
  selected.forEach(ex => {
    const li = document.createElement("li");
    li.textContent = ex;
    exerciseList.appendChild(li);
  });

  workoutPlan.style.display = "block";
});

// Timer
let timer;
startTimerBtn.addEventListener("click", () => {
  let time = 30; // 30 seconds
  clearInterval(timer);

  timer = setInterval(() => {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    timerDisplay.textContent =
      `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    time--;

    if (time < 0) {
      clearInterval(timer);
      timerDisplay.textContent = "Done!";
      alert("Time’s up! Great job!");
    }
  }, 1000);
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

