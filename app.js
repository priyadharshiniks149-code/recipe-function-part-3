(function () {

  // -------- Recipe Data --------
  const recipes = [
    {
      id: 1,
      title: "Pasta",
      ingredients: ["Pasta", "Tomato Sauce", "Salt"],
      steps: [
        "Boil water",
        {
          text: "Cook pasta",
          subSteps: [
            "Add pasta to water",
            "Cook for 10 minutes",
            {
              text: "Drain pasta",
              subSteps: ["Use strainer", "Remove extra water"]
            }
          ]
        },
        "Add sauce and mix"
      ]
    },
    {
      id: 2,
      title: "Sandwich",
      ingredients: ["Bread", "Butter", "Vegetables"],
      steps: [
        "Take bread slices",
        "Apply butter",
        {
          text: "Add vegetables",
          subSteps: ["Tomato", "Cucumber", "Onion"]
        },
        "Close sandwich"
      ]
    }
  ];

  const container = document.getElementById("recipe-container");

  // -------- Recursive Function --------
  function renderSteps(steps) {
    let ul = document.createElement("ul");

    steps.forEach(step => {
      let li = document.createElement("li");

      if (typeof step === "string") {
        li.textContent = step;
      } else {
        li.textContent = step.text;
        li.appendChild(renderSteps(step.subSteps)); // recursion
      }

      ul.appendChild(li);
    });

    return ul;
  }

  // -------- Render Recipes --------
  function renderRecipes() {
    container.innerHTML = "";

    recipes.forEach(recipe => {
      const card = document.createElement("div");
      card.className = "recipe-card";

      card.innerHTML = `
        <h2>${recipe.title}</h2>
        <button data-action="steps">Show Steps</button>
        <button data-action="ingredients">Show Ingredients</button>

        <div class="steps hidden">
          <h4>Steps</h4>
        </div>

        <div class="ingredients hidden">
          <h4>Ingredients</h4>
          <ul>
            ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
          </ul>
        </div>
      `;

      // add steps using recursion
      card.querySelector(".steps").appendChild(renderSteps(recipe.steps));

      container.appendChild(card);
    });
  }

  // -------- Event Delegation --------
  container.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") return;

    const card = e.target.closest(".recipe-card");

    if (e.target.dataset.action === "steps") {
      card.querySelector(".steps").classList.toggle("hidden");
    }

    if (e.target.dataset.action === "ingredients") {
      card.querySelector(".ingredients").classList.toggle("hidden");
    }
  });

  // -------- Init --------
  function init() {
    renderRecipes();
  }

  init();

})();
