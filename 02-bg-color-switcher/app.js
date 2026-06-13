// ============================================================
//  BG COLOR SWITCHER — app.js
//  colors.js is loaded before this, so PALETTE_COLORS is available.
// ============================================================

// ── STEP 1: Grab DOM elements ────────────────────────────────
// Select: randomBtn, paletteBtn, palette (div), colorLabel, historyList, clearHistoryBtn


// ── STEP 2: State ────────────────────────────────────────────
// Create an array called `history` to track applied colors.
// e.g.  const history = []


// ── STEP 3: Helper — applyColor(hex) ────────────────────────
// Write a function that:
//   1. Sets document.body.style.background to the hex string
//   2. Updates #colorLabel's textContent to the hex string
//   3. Pushes the hex into `history`
//   4. Calls renderHistory()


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


// ── STEP 6: Palette toggle + render swatches ────────────────
// paletteBtn click:
//   Toggle the 'hidden' class on the #palette div.
//   If palette is being shown for the FIRST time (or is empty),
//   loop over PALETTE_COLORS and create a <div class="swatch">
//   for each one, set its background, and add a click listener
//   that calls applyColor() with that color.


// ── STEP 7: Clear history ────────────────────────────────────
// Reset the `history` array to [] and call renderHistory().


// ── BONUS CHALLENGES ─────────────────────────────────────────
// 1. Detect if the background is dark or light, and switch
//    the .ui-box text color accordingly for readability.
//    Hint: parse the RGB components and compute luminance.
// 2. Add a "Copy to clipboard" feature when clicking a history item.
//    Use: navigator.clipboard.writeText(hex)
// 3. Limit history to the last 10 items.
