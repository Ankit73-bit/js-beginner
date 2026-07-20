// questions.js — Quiz data file
// You do NOT need to modify this file.
// Your app.js will import from this via the global `QUESTIONS` variable.

const QUESTIONS = [
  {
    question: "Which keyword creates a variable that CANNOT be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2,
  },
  {
    question: "What does `typeof null` return in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    answer: 2,
  },
  {
    question: "What is the output of: `console.log(0.1 + 0.2 === 0.3)`?",
    options: ["true", "false", "undefined", "TypeError"],
    answer: 1,
  },
  {
    question: "Which method adds an element to the END of an array?",
    options: ["unshift()", "push()", "pop()", "shift()"],
    answer: 1,
  },
  {
    question: "What does `===` check compared to `==`?",
    options: [
      "Nothing, they are identical",
      "=== checks value only",
      "=== checks both value and type",
      "=== is used for objects only",
    ],
    answer: 2,
  },
  {
    question: "What is the output of: `console.log(typeof undefined)`?",
    options: ["'null'", "'undefined'", "'object'", "'void'"],
    answer: 1,
  },
  {
    question: "Which event fires every time the user types in an input?",
    options: ["change", "keypress", "input", "type"],
    answer: 2,
  },
  {
    question: "How do you select an element with id='box' from the DOM?",
    options: [
      "document.querySelector('.box')",
      "document.getElement('box')",
      "document.getElementById('box')",
      "document.select('#box')",
    ],
    answer: 2,
  },
  {
    question: "What does `array.length` return for `[1, 2, 3]`?",
    options: ["2", "3", "4", "undefined"],
    answer: 1,
  },
  {
    question: "Which of these is a FALSY value in JavaScript?",
    options: ["'false'", "[]", "0", "{}"],
    answer: 2,
  },
];
