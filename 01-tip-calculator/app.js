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
const billAmount = document.getElementById("bill");
let tip = document.getElementById("tip");
const people = document.getElementById("people");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const tipAmount = document.getElementById("tipAmount");
const totalBill = document.getElementById("totalBill");
const perPerson = document.getElementById("perPerson");
const errorMsg = document.getElementById("error");
const result = document.querySelector(".result");

const tipBtn1 = document.getElementById("tip-1");
const tipBtn2 = document.getElementById("tip-2");
const tipBtn3 = document.getElementById("tip-3");
const tipBtn4 = document.getElementById("tip-4");

function handleTipPreset(btnElement) {
  if (btnElement) {
    btnElement.parentElement.addEventListener("click", () => {
      const tipValue = Number(btnElement.textContent);
      tip.value = tipValue;
    });
  }
}

handleTipPreset(tipBtn1);
handleTipPreset(tipBtn2);
handleTipPreset(tipBtn3);
handleTipPreset(tipBtn4);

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
function convertToNum(el) {
  const gettingValue = el.value === undefined ? el.textContent : el.value; // return always a string
  return Number(gettingValue); // converting string to number
}

calculateBtn.addEventListener("click", () => {
  // converting element value to number for calculations
  const bill = convertToNum(billAmount);
  const tipPercent = convertToNum(tip);
  const totalPeople = convertToNum(people);

  // validation
  if (
    Number.isNaN(bill) ||
    Number.isNaN(tipPercent) ||
    Number.isNaN(totalPeople)
  ) {
    errorMsg.textContent = "Please enter valid numbers.";
    return;
  }

  if (bill <= 0) {
    billAmount.style.border = "1px solid red";
    errorMsg.textContent = "Bill Amount must be greater than 0";
    return;
  } else {
    billAmount.style.border = "";
  }

  if (tipPercent < 0) {
    tip.style.border = "1px solid red";
    errorMsg.textContent = "Tip must be greater than or equal to 0";
    return;
  } else {
    tip.style.border = "";
  }

  if (totalPeople < 1 || totalPeople % 1 !== 0) {
    people.style.border = "1px solid red";
    errorMsg.textContent =
      "People must be a whole number and greater than or equal to 1";
    return;
  } else {
    people.style.border = "";
  }

  errorMsg.textContent = "";

  const totalTipAmt = bill * (tipPercent / 100);
  const totalBillAmt = bill + totalTipAmt;
  const perPersonShare = totalBillAmt / totalPeople;

  tipAmount.textContent = `₹ ${totalTipAmt.toFixed(2)}`;
  totalBill.textContent = `₹ ${totalBillAmt.toFixed(2)}`;
  perPerson.textContent = `₹ ${perPersonShare.toFixed(2)}`;

  result.style.display = "block";
});

// ── STEP 3: resetBtn click handler ──────────────────────────
// Clear all three inputs and reset result spans back to ₹0.00
// Also clear any error message.

resetBtn.addEventListener("click", () => {
  billAmount.value = "";
  tip.value = "";
  people.value = "";

  tipAmount.textContent = `₹ 0.00`;
  totalBill.textContent = `₹ 0.00`;
  perPerson.textContent = `₹ 0.00`;

  errorMsg.textContent = "";
  result.style.display = "";
});

// ── BONUS CHALLENGES (after basics work) ────────────────────
// 1. Add preset tip buttons: 10%, 15%, 18%, 20%
//    Clicking one fills the tip input automatically.
// 2. Make the result section invisible until first calculation.
//    Toggle a CSS class to show/hide it.
// 3. Add input validation that highlights the border of
//    invalid fields in red using a CSS class.
