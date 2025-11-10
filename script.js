const form = document.getElementById("multiStepForm");
const formSteps = document.querySelectorAll(".form-step");
let currentStep = 0;

document.querySelectorAll(".next-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (validateStep(currentStep)) changeStep("next");
  });
});

document.querySelectorAll(".prev-btn").forEach(btn => {
  btn.addEventListener("click", () => changeStep("prev"));
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const sleep = parseFloat(document.getElementById("sleep").value);
  const wake = document.getElementById("wake").value;
  const energy = parseInt(document.getElementById("energy").value);
  const focus = parseInt(document.getElementById("focus").value);
  const caffeine = parseInt(document.getElementById("caffeine").value);

  const targetSleep = 7.5;
  const caffeineCutoff = 200; // mg

  let feedback = "";

  // Sleep logic
  if (sleep < targetSleep) feedback += "⚠️ Try sleeping 15–30 minutes earlier.<br>";
  else if (sleep > targetSleep + 0.5) feedback += "✅ You’re getting enough rest.<br>";
  else feedback += "😴 Sleep duration is optimal.<br>";

  // Energy
  if (energy < 5) feedback += "☀️ Low morning energy — try more sunlight or short walks.<br>";
  else feedback += "💪 Energy levels are stable.<br>";

  // Focus
  if (focus < 6) feedback += "📉 Focus is low — schedule tough work during your peak hours.<br>";
  else feedback += "🚀 Focus performance is good.<br>";

  // Caffeine
  if (caffeine > caffeineCutoff) feedback += "☕ Limit caffeine before mid-afternoon.<br>";
  else feedback += "👍 Caffeine intake is healthy.<br>";

  if (energy >= 7 && focus >= 7 && sleep >= targetSleep - 0.25)
    feedback += "<br>🌟 Excellent! Your sleep–productivity balance is optimized.";

  document.getElementById("feedback").innerHTML = feedback;

  // Reset to first step after submission
  currentStep = 0;
  updateFormSteps();
});

function changeStep(direction) {
  formSteps[currentStep].classList.remove("active");
  currentStep = direction === "next" ? currentStep + 1 : currentStep - 1;
  updateFormSteps();
}

function updateFormSteps() {
  formSteps[currentStep].classList.add("active");
}

function validateStep(step) {
  const inputs = formSteps[step].querySelectorAll("input[required]");
  for (let input of inputs) {
    if (!input.value) {
      input.style.borderColor = "red";
      return false;
    }
    input.style.borderColor = "#ccc";
  }
  return true;
}
