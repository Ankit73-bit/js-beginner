# Project 01 — Tip Calculator

## What you're building

A bill-splitting tip calculator. Enter a bill amount, tip %, and number of people → it shows tip amount, total, and per-person share.

---

## Concepts you MUST know before writing the JS

### 1. Variables & Data Types

- `const` vs `let` — when to use each
- The difference between a **string** `"42"` and a **number** `42`
- Why inputs always give you strings even when the user types a number

### 2. Type Conversion

```js
Number("42"); // 42
parseFloat("3.5"); // 3.5
parseInt("10px"); // 10
```

Understand _why_ `"5" + 3 === "53"` but `Number("5") + 3 === 8`.

### 3. DOM Selection

```js
document.getElementById("bill");
document.querySelector("#bill");
```

Know the difference. Know when to use each.

### 4. Reading Input Values

```js
const input = document.getElementById("bill");
input.value; // always a string
Number(input.value); // number you can calculate with
```

### 5. Event Listeners

```js
btn.addEventListener('click', function() { ... })
// or arrow function:
btn.addEventListener('click', () => { ... })
```

Understand: what is an _event_? What is a _callback_?

### 6. Arithmetic & Math

- Basic operators: `+`, `-`, `*`, `/`
- `toFixed(2)` — rounds a number to 2 decimal places (returns a string)
- Modulo `%` — useful for checking whole numbers

### 7. Conditionals & Validation

```js
if (value <= 0 || isNaN(value)) {
  // show error
}
```

Know: `isNaN()`, `||`, `&&`, `!`

### 8. DOM Manipulation

```js
element.textContent = "₹25.00"; // change text
element.textContent = ""; // clear text
```

---

## Your Tasks (in order)

- [ ] Grab all 8 DOM elements at the top of `app.js`
- [ ] Write the calculate button handler
- [ ] Write the reset button handler
- [ ] Test edge cases: 0 bill, 0 people, negative numbers, letters in inputs

### Bonus Tasks

- [ ] Add 4 preset tip buttons in HTML + wire them in JS
- [ ] Hide `.result` with `display: none` initially; show it after first valid calculation
- [ ] Add red border class to invalid inputs

---

## Things to Watch Out For

| Problem                     | Why it happens                      | Fix                           |
| --------------------------- | ----------------------------------- | ----------------------------- |
| Result shows `NaN`          | Input value not converted to number | Wrap with `Number()`          |
| Division gives `Infinity`   | Dividing by 0 (0 people)            | Validate before calculating   |
| Reset doesn't clear display | Forgot to reset `textContent`       | Set each span back to `₹0.00` |

---

## My Suggestions for You

1. **Write the logic on paper first.** Before touching code, literally write: `tipAmount = bill × (tip / 100)`. This habit will save you endlessly in harder projects.

2. **Use `console.log()` obsessively.** After reading each input value, log it. Check if it's a string or number _before_ you try to do math.

3. **Validate _before_ you calculate.** Don't let bad input reach your math logic. Early return/guard clause is a clean pattern:

   ```js
   if (people < 1) {
     error.textContent = "Need at least 1 person";
     return; // stops here, doesn't run calculation
   }
   ```

4. **Understand `toFixed(2)`.** It returns a _string_, not a number. That's fine here because you're putting it into `textContent`. But know this distinction.

5. **After you finish** — open DevTools Console (F12) and break your own app. What happens if you type "abc" in the bill field? Fix it.

---

## After You're Done — Write in your REFLECTION.md

- What was the hardest part?
- What did `Number()` vs `parseInt()` teach you?
- Did you use `const` or `let` for DOM elements — and why?
- What would you do differently?
