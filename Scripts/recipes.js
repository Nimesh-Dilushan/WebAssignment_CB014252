const recipes = {
  oats: {
    title: "Overnight Oats",
    image: "assets/images/oats.jpg",
    description: "Creamy oats soaked overnight with fruits and seeds.",
    ingredients: ["1/2 cup rolled oats", "1 cup milk", "1 tbsp chia seeds", "1 banana"],
    steps: ["Mix oats, milk, chia in a jar.", "Refrigerate overnight.", "Top with banana slices and enjoy."]
  },
  pancakes: {
    title: "Banana Pancakes",
    image: "assets/images/pancakes.jpg",
    description: "Fluffy pancakes made with bananas and oats.",
    ingredients: ["2 bananas", "1 cup oats", "1 egg", "1 tsp baking powder"],
    steps: ["Mash bananas.", "Blend with oats, egg, and baking powder.", "Cook on skillet until golden."]
  },
  salad: {
    title: "Quinoa Salad",
    image: "assets/images/salad.jpg",
    description: "A protein-packed salad with quinoa, veggies, and olive oil.",
    ingredients: ["1 cup quinoa", "1 cucumber", "1 tomato", "2 tbsp olive oil"],
    steps: ["Cook quinoa and let it cool.", "Chop veggies.", "Mix all with olive oil."]
  },
  wrap: {
    title: "Veggie Wrap",
    image: "assets/images/wrap.jpg",
    description: "A whole wheat wrap stuffed with fresh vegetables and hummus.",
    ingredients: ["1 whole wheat wrap", "1/2 cup hummus", "Lettuce", "Carrot strips", "Cucumber slices"],
    steps: ["Spread hummus on wrap.", "Layer with veggies.", "Roll tightly and slice."]
  },
  smoothie: {
    title: "Green Smoothie",
    image: "assets/images/smoothie.jpg",
    description: "Spinach, banana, and chia blended into a refreshing drink.",
    ingredients: ["1 banana", "1 cup spinach", "1 tbsp chia seeds", "1 cup almond milk"],
    steps: ["Add all ingredients to blender.", "Blend until smooth.", "Serve chilled."]
  },
  energyballs: {
    title: "Energy Balls",
    image: "assets/images/energyballs.jpg",
    description: "Nut butter, oats, and honey rolled into bite-sized snacks.",
    ingredients: ["1 cup oats", "1/2 cup peanut butter", "1/4 cup honey", "2 tbsp flax seeds"],
    steps: ["Mix oats, peanut butter, honey, flax seeds.", "Roll into balls.", "Refrigerate for 1 hour."]
  }
};


// Selectors
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const recipeCards = document.querySelectorAll(".recipe-card");
const modal = document.getElementById("recipe-modal");
const closeModal = document.getElementById("close-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalIngredients = document.getElementById("modal-ingredients");
const modalSteps = document.getElementById("modal-steps");
const modalNutrition = document.getElementById("modal-nutrition");


// Open modal on card click
recipeCards.forEach(card => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").textContent;
    const imgSrc = card.querySelector("img").src;
    const ingredients = Array.from(card.querySelectorAll(".recipe-details ul li")).map(li => li.textContent);
    const steps = Array.from(card.querySelectorAll(".recipe-details ol li")).map(li => li.textContent);
    const nutritionTable = card.querySelector(".nutrition");

    modalTitle.textContent = title;
    modalImage.src = imgSrc;

    // Fill ingredients
    modalIngredients.innerHTML = "";
    ingredients.forEach(ing => {
      const li = document.createElement("li");
      li.textContent = ing;
      modalIngredients.appendChild(li);
    });

    // Fill steps
    modalSteps.innerHTML = "";
    steps.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      modalSteps.appendChild(li);
    });

    // Fill nutrition
    modalNutrition.innerHTML = "";
    if (nutritionTable) {
      modalNutrition.innerHTML = nutritionTable.innerHTML;
    }

    modal.classList.remove("hidden");
  });
});

// Close modal
// Close modal on X button
closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Close when clicking outside modal content
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});








// Search filter
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  filterRecipes(query, categoryFilter.value);
});

// Category filter
categoryFilter.addEventListener("change", () => {
  const query = searchInput.value.toLowerCase();
  filterRecipes(query, categoryFilter.value);
});

// Combined filter function
function filterRecipes(searchText, category) {
  recipeCards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const description = card.querySelector("p").textContent.toLowerCase();
    const cardCategory = card.getAttribute("data-category");

    const matchesSearch =
      title.includes(searchText) || description.includes(searchText);
    const matchesCategory =
      category === "all" || cardCategory === category;

    if (matchesSearch && matchesCategory) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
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

