// ============================================================
//  TIP CALCULATOR — app.js
//  Your job: write the JS logic below.
//  DO NOT change index.html or style.css.
// ============================================================

// ── STEP 1: Grab DOM elements ────────────────────────────────
// Select the following by their id:
//   bill, tip, people (inputs)
//   calculateBtn, resetBtn (buttons)
//   tipAmount, totalBill, perPerson (result spans)
//   error (paragraph)
//
// Use: document.getElementById('...')


// ── STEP 2: calculateBtn click handler ──────────────────────
// When clicked:
//   1. Read the values from the three inputs.
//   2. Convert them from strings to numbers.
//      Hint: Number('42') === 42
//   3. Validate:
//      - bill must be > 0
//      - tip must be >= 0
//      - people must be >= 1 (and a whole number)
//      Show a message in the #error element if invalid.
//   4. Calculate:
//      tipAmount  = bill * (tipPercent / 100)
//      totalBill  = bill + tipAmount
//      perPerson  = totalBill / people
//   5. Display results in the three result spans.
//      Format to 2 decimal places: num.toFixed(2)
//      Prefix with ₹ symbol.
//   6. Clear the error message on success.


// ── STEP 3: resetBtn click handler ──────────────────────────
// Clear all three inputs and reset result spans back to ₹0.00
// Also clear any error message.


// ── BONUS CHALLENGES (after basics work) ────────────────────
// 1. Add preset tip buttons: 10%, 15%, 18%, 20%
//    Clicking one fills the tip input automatically.
// 2. Make the result section invisible until first calculation.
//    Toggle a CSS class to show/hide it.
// 3. Add input validation that highlights the border of
//    invalid fields in red using a CSS class.
