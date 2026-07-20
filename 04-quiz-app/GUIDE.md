# Project 04 — Quiz App

## What you're building
A 10-question JavaScript quiz with 3 screens: Start → Questions → Results. Each question shows 4 options; correct/wrong answers are highlighted. A final screen shows score with a per-question breakdown.

---

## Concepts you MUST know

### 1. Arrays of Objects
Your data lives in `questions.js` as an array of objects:
```js
const QUESTIONS = [
  { question: "...", options: ["A","B","C","D"], answer: 2 },
  ...
]
```
Practice:
```js
QUESTIONS[0].question       // first question text
QUESTIONS[0].options[2]     // third option
QUESTIONS[0].answer         // correct index (2)
```

### 2. State Variables
Your quiz has *state* — data that changes as the user interacts:
```js
let currentIndex = 0    // which question we're on
let score = 0           // how many correct
let userAnswers = []    // what the user picked (for breakdown)
```
Every time the UI changes, it's because *state* changed first. Update state → update UI.

### 3. Dynamic Element Creation
You'll generate option buttons in JS:
```js
QUESTIONS[0].options.forEach((optionText, index) => {
  const btn = document.createElement('button')
  btn.textContent = optionText
  btn.dataset.index = index
  optionsContainer.appendChild(btn)
})
```
Understand `forEach`, arrow functions, and `dataset`.

### 4. Disabling Buttons After Answer
```js
const allButtons = optionsContainer.querySelectorAll('button')
allButtons.forEach(btn => btn.disabled = true)
```
After answering, you disable ALL option buttons so clicking again doesn't count.

### 5. Showing/Hiding Screens
```js
startScreen.classList.add('hidden')
quizScreen.classList.remove('hidden')
```
Three screens, only one visible at a time. A helper function is ideal here:
```js
function showScreen(screenElement) { ... }
```

### 6. Percentage Math
```js
const percent = Math.round((score / QUESTIONS.length) * 100)
```

### 7. Conditional Emoji / Message
```js
if (percent >= 80) {
  emoji = '🎉'
  title = 'Excellent!'
} else if (percent >= 50) {
  emoji = '👍'
  title = 'Good effort!'
} else {
  emoji = '😅'
  title = 'Keep practicing!'
}
```

### 8. Resetting State (Restart)
When the user clicks "Try Again", you need to reset: `currentIndex = 0`, `score = 0`, `userAnswers = []`, clear the options container, go back to start screen.

---

## Your Tasks (in order)

- [ ] Wire Start button → show quiz screen, load question 1
- [ ] Write `loadQuestion(index)` — updates question text, creates 4 option buttons
- [ ] Write `handleAnswer(selectedIndex)` — check correct/wrong, disable buttons, show Next
- [ ] Wire Next button → increment index, load next question OR show results
- [ ] Write `showResults()` — calculate score/percent, update emoji/title/summary/breakdown
- [ ] Wire Restart button → reset everything, go to start screen
- [ ] Update progress bar width and question number on each question

### Bonus Tasks
- [ ] Add a 15-second countdown timer per question; auto-move if time runs out
- [ ] Show which answer was correct when user picks wrong
- [ ] Animate the progress bar smoothly

---

## Common Mistakes

| Mistake | Why it happens | Fix |
|--------|---------------|-----|
| Options keep stacking | Didn't clear `optionsContainer.innerHTML` before rendering | Clear it at start of `loadQuestion()` |
| Score keeps adding on restart | Forgot to reset `score = 0` | Reset all state variables |
| `querySelectorAll` returns empty | Ran it before buttons were appended | Call it *after* building the DOM |
| Wrong answer highlighted even on correct pick | Confused `selectedIndex === answer` logic | Log both values first |

---

## My Suggestions

1. **Draw the state machine before coding.** Three screens, 4 possible states: `idle → question → answered → results`. What triggers each transition? Draw it on paper. 

2. **Don't hardcode 10.** Use `QUESTIONS.length` everywhere. If you change the question count, your code won't break.

3. **Build a `renderQuestion()` vs `handleAnswer()` split.** One function *displays*, one function *processes*. Never mix them. This separation will become habit with React.

4. **`dataset` is powerful.** `btn.dataset.index = index` on each option button means in your click handler you do `Number(e.target.dataset.index)` to know which option was clicked — without needing closures you might not fully understand yet.

5. **Build the happy path first.** Get a quiz that works perfectly when everything goes right. Then handle edge cases (last question, restart).

---

## After You're Done — Write in your REFLECTION.md

- How did you store "what the user answered" for the breakdown screen?
- What was the hardest state to manage?
- Did you use `innerHTML` or `createElement` for options — why?
- What happens if QUESTIONS array has only 1 item? Does your code handle it?
