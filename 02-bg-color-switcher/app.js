// ============================================================
//  BG COLOR SWITCHER — app.js
//  colors.js is loaded before this, so PALETTE_COLORS is available.
// ============================================================

// ── STEP 1: Grab DOM elements ────────────────────────────────
// Select: randomBtn, paletteBtn, palette (div), colorLabel, historyList, clearHistoryBtn
const randomBtn = document.getElementById("randomBtn");
const paletteBtn = document.getElementById("paletteBtn");
const palette = document.getElementById("palette"); // div element
const colorLabel = document.getElementById("colorLabel");
const historyList = document.getElementById("historyList"); // ul element (li will be added in the ul (unorder list))
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const uiBox = document.querySelector(".ui-box");

// ── STEP 2: State ────────────────────────────────────────────
// Create an array called `history` to track applied colors.
// e.g.  const history = []
let history = [];

// ── STEP 3: Helper — applyColor(hex) ────────────────────────
// Write a function that:
//   1. Sets document.body.style.background to the hex string
//   2. Updates #colorLabel's textContent to the hex string
//   3. Pushes the hex into `history`
//   4. Calls renderHistory()

function applyColor(hex) {
  document.body.style.background = hex;
  colorLabel.textContent = hex;
  if (history.length <= 10 -1) {
    history.push(hex);
  }
  renderHistory();
}

// ── STEP 4: renderHistory() ─────────────────────────────────
// Clears #historyList, then loops over `history` in reverse
// (most recent first) and creates an <li> for each color:
//
//   <li>
//     <span class="history-dot" style="background: #hex"></span>
//     #hex
//   </li>
//
// Clicking a history <li> should re-apply that color.
// Hint: innerHTML vs createElement — try both, understand the difference.
function renderHistory() {
  const copyHistory = [...history].reverse();
  historyList.innerHTML = ""; // clear the historyList;

  for (let i = 0; i < copyHistory.length; i++) {
    const li = document.createElement("li");
    li.dataset.color = copyHistory[i];

    const span = document.createElement("span");
    span.className = "history-dot";
    span.style = `background: ${copyHistory[i]}`;

    li.appendChild(span);
    // li.textContent removes all child element and because of that it removes the sapn element
    li.append(`${copyHistory[i]}`);

    historyList.appendChild(li);

    // historyList.innerHTML = `
    // <li><span class="history-dot" style="background: ${copyHistory[i]}"}></span>${copyHistory[i]}</li>
    // `;
  }
}

historyList.addEventListener("click", (e) =>{
  const li = e.target.closest("li");

  if (!li) return;

  navigator.clipboard.writeText(li.dataset.color);
  applyColor(li.dataset.color)
})

// ── STEP 5: Random color button ─────────────────────────────
// On click: generate a random hex color and call applyColor().
//
// Generating a random hex:
//   Math.random() gives 0–0.999...
//   Math.floor(Math.random() * 16777216) gives 0–16777215
//   .toString(16) converts to hex string
//   .padStart(6, '0') ensures 6 characters
//   Prepend '#'
//
// Try to figure out the full line yourself before peeking at hints.
function generateRandomHex() {
  let hex = "#";
  let randomNumber = Math.floor(Math.random() * 16777216);
  const hexNumber = randomNumber.toString(16).padStart(6, "0");
  hex += hexNumber;
  return hex;
}

randomBtn.addEventListener("click", () => {
  const colorHex = generateRandomHex();

  // Remove #
  const removeHash = colorHex.replace('#', '');

  // assinging 2 values to the from the hex to r,g,b
  const R = parseInt((removeHash[0] + removeHash[1]), 16);
  const G = parseInt((removeHash[2] + removeHash[3]), 16);
  const B = parseInt((removeHash[4] + removeHash[5]), 16);

  // applying luminance formula
  const luminance = 0.299 * R + 0.587 * G + 0.114 * B;

  applyColor(colorHex);
  
  if (luminance > 186) {
    uiBox.style.color = "black"
  } else {
    uiBox.style.color = "white"
  }
});

// ── STEP 6: Palette toggle + render swatches ────────────────
// paletteBtn click:
//   Toggle the 'hidden' class on the #palette div.
//   If palette is being shown for the FIRST time (or is empty),
//   loop over PALETTE_COLORS and create a <div class="swatch">
//   for each one, set its background, and add a click listener
//   that calls applyColor() with that color.

// Event Delegation
// We use event delegation when we want to add the event listner to all the child element of the parents,
// so instead of adding event listner to each child element we add the event listner to the parent element and provide the data-*
// dynamically to get that each child element should have some thing in common such as class name or tagname like p, li, span
palette.addEventListener("click", (e) => {
  if (e.target.classList.contains("swatch")) {
    applyColor(e.target.dataset.color);
  }
});

for (const color of PALETTE_COLORS) {
  const div = document.createElement("div");

  div.className = "swatch";
  div.style.background = color;
  div.dataset.color = color;

  palette.appendChild(div);
}

paletteBtn.addEventListener("click", () => {
  palette.classList.toggle("hidden");
});

// ── STEP 7: Clear history ────────────────────────────────────
// Reset the `history` array to [] and call renderHistory().
clearHistoryBtn.addEventListener("click", () => {
  history = [];
  renderHistory();
});

// ── BONUS CHALLENGES ─────────────────────────────────────────
// 1. Detect if the background is dark or light, and switch
//    the .ui-box text color accordingly for readability.
//    Hint: parse the RGB components and compute luminance.
// 2. Add a "Copy to clipboard" feature when clicking a history item.
//    Use: navigator.clipboard.writeText(hex)
// 3. Limit history to the last 10 items.
