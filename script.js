const skinButtons = document.querySelectorAll("#skin-type-buttons .chip");
const routineButtons = document.querySelectorAll("#routine-buttons .chip");
const problemButtons = document.querySelectorAll("#problem-buttons .chip");
const skinTip = document.getElementById("skin-tip");
const routineResult = document.getElementById("routine-result");
const mythCards = document.querySelectorAll(".myth-card");
const factOutput = document.getElementById("fact-output");
const problemTitle = document.getElementById("problem-title");
const problemSteps = document.getElementById("problem-steps");

const skinTypeTips = {
  oily: "Gel based, salicylic acid ya niacinamide wala face wash use karo. Heavy creamy cleanser avoid karo.",
  dry: "Cream based hydrating face wash choose karo jisme glycerin ya ceramide ho. Lukewarm water use karo.",
  combination: "Mild balancing cleanser best hai. T-zone oily ho to sirf wahan deep cleanse karo.",
  sensitive: "Fragrance-free aur sulfate-free gentle cleanser lo. Patch test zaroor karo."
};

const routineTips = {
  0: "Aaj se start karo: raat ko ek baar wash karna minimum rakho.",
  1: "Achha start. Morning + night 2 baar routine se better oil control milega.",
  2: "Perfect routine. Skin barrier ko safe rakhte hue clean feel milegi.",
  3: "3+ baar usually zyada hota hai. Over-washing se dryness aur irritation ho sakti hai."
};

const problemSolutions = {
  acne: {
    title: "Pimples/Acne Solution",
    steps: [
      "Salicylic acid face wash 2 baar use karo.",
      "Face ko touch kam karo.",
      "Non-comedogenic moisturizer use karo.",
      "Severe case me dermatologist dikhao."
    ]
  },
  dryness: {
    title: "Dryness Solution",
    steps: [
      "Cream cleanser use karo.",
      "Wash ke turant baad moisturizer lagao.",
      "Hot water avoid karo.",
      "Night me hydrating cream use karo."
    ]
  },
  dullness: {
    title: "Dull Skin Solution",
    steps: [
      "Mild brightening cleanser use karo.",
      "Week me 1-2 baar gentle exfoliation.",
      "Daily sunscreen lagao.",
      "Sleep aur paani pe focus karo."
    ]
  },
  sensitivity: {
    title: "Sensitivity Solution",
    steps: [
      "Fragrance-free cleanser choose karo.",
      "Patch test karo.",
      "Harsh scrub avoid karo.",
      "Redness rahe to doctor consult karo."
    ]
  },
  blackheads: {
    title: "Blackheads Solution",
    steps: [
      "Salicylic acid cleanser helpful hai.",
      "Week me 1 clay mask.",
      "Heavy makeup products avoid karo.",
      "Blackheads squeeze mat karo."
    ]
  },
  tan: {
    title: "Tan/Pollution Solution",
    steps: [
      "Evening cleanse pakka karo.",
      "Niacinamide based cleanser try karo.",
      "SPF 30+ daily use karo.",
      "Outdoor ke baad gentle wash karo."
    ]
  }
};

function setActiveButton(buttons, target) {
  buttons.forEach((btn) => btn.classList.remove("active"));
  target.classList.add("active");
}

function updateSkinTip(type) {
  skinTip.textContent = skinTypeTips[type];
}

function updateRoutineTip(count) {
  routineResult.textContent = routineTips[count];
}

function updateProblemSolution(problem) {
  const current = problemSolutions[problem];
  problemTitle.textContent = current.title;
  problemSteps.innerHTML = current.steps.map((step) => "<li>" + step + "</li>").join("");
}

skinButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(skinButtons, button);
    updateSkinTip(button.dataset.type);
  });
});

routineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(routineButtons, button);
    updateRoutineTip(button.dataset.count);
  });
});

problemButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(problemButtons, button);
    updateProblemSolution(button.dataset.problem);
  });
});

mythCards.forEach((card) => {
  card.addEventListener("click", () => {
    factOutput.textContent = "Fact: " + card.dataset.fact;
  });
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

updateSkinTip("oily");
updateRoutineTip("2");
updateProblemSolution("acne");
