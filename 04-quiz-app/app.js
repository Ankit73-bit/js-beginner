const questionData = QUESTIONS;

let userAnswers = [];
let currentIndex = 0;
let score = 0;

// Dom element selection
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultsScreen = document.getElementById("resultsScreen");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const scoreDisplay = document.getElementById("scoreDisplay");
const totalQuestions = document.querySelectorAll(".totalQuestions");

totalQuestions.forEach(
  (element) => (element.textContent = questionData.length),
);

function showScreen(screenEl) {
  if (screenEl === startScreen) {
    startScreen.classList.remove("hidden");
    quizScreen.classList.add("hidden");
    resultsScreen.classList.add("hidden");
  } else if (screenEl === quizScreen) {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    resultsScreen.classList.add("hidden");
  } else if (screenEl === resultsScreen) {
    startScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");
  }
}

startBtn.addEventListener("click", () => showScreen(quizScreen));

function loadQuestion(data) {
  return (questionText.textContent = data[currentIndex].question);
}

function loadOptions(data) {
  data[currentIndex].options.forEach((optiontext, index) => {
    const btn = document.createElement("button");
    btn.textContent = optiontext;
    btn.dataset.index = index;
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(selectedIndex) {
  optionsContainer.addEventListener("click", (e) => {
    const userAnswer = Number(e.target.dataset.index);
    console.log(userAnswer);

    if (questionData[selectedIndex].answer === userAnswer) {
      score += 1;
      console.log("score", score);
      scoreDisplay.textContent = `Score: ${score}`;
    }

    const allButtons = optionsContainer.querySelectorAll("button");
    allButtons.forEach((btn) => (btn.disabled = true));

    nextBtn.classList.remove("hidden");
  });
}

loadQuestion(questionData);
loadOptions(questionData);
handleAnswer(currentIndex);

nextBtn.addEventListener("click", () => {
  optionsContainer.innerHTML = "";
  currentIndex += 1;
  loadQuestion(questionData);
  loadOptions(questionData);
  handleAnswer(currentIndex);
});
