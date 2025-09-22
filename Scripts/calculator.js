const form = document.getElementById("calcForm");
const results = document.getElementById("results");

form.addEventListener("submit", e => {
  e.preventDefault();

  const age = parseInt(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const activity = parseFloat(document.getElementById("activity").value);

  // Calculate BMR
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Calculate TDEE
  const tdee = bmr * activity;

  // Macronutrient breakdown
  const carbs = (tdee * 0.5) / 4;
  const protein = (tdee * 0.2) / 4;
  const fat = (tdee * 0.3) / 9;

  // Display results
  document.getElementById("bmr").textContent = bmr.toFixed(0);
  document.getElementById("tdee").textContent = tdee.toFixed(0);
  document.getElementById("carbs").textContent = carbs.toFixed(0);
  document.getElementById("protein").textContent = protein.toFixed(0);
  document.getElementById("fat").textContent = fat.toFixed(0);

  // Animate progress bars (percentage of total calories)
  document.getElementById("carbsBar").style.width = "50%";
  document.getElementById("proteinBar").style.width = "20%";
  document.getElementById("fatBar").style.width = "30%";

  results.style.display = "block";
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

