# Project 02 — Background Color Switcher

## What you're building
Click a button → background changes to a random color. Or pick from a palette. A history list lets you re-apply past colors.

---

## Concepts you MUST know

### 1. Arrays
```js
const arr = ['red', 'blue', 'green']
arr.push('yellow')          // add to end
arr[0]                       // 'red'
arr.length                   // 4
[...arr].reverse()           // reversed copy (original untouched)
```
You'll use arrays for storing color history and looping over the palette.

### 2. Functions
```js
function applyColor(hex) {
  // reusable block
}
// or
const applyColor = (hex) => { ... }
```
Understand: *why* write a function instead of repeating code?

### 3. DOM Style Manipulation
```js
document.body.style.background = '#e74c3c'
element.style.backgroundColor = '#3498db'
```

### 4. Creating Elements Dynamically
```js
const li = document.createElement('li')
li.textContent = '#ff0000'
li.classList.add('some-class')
parentElement.appendChild(li)
```
vs.
```js
parentElement.innerHTML = '<li>#ff0000</li>'
```
Know the difference — `innerHTML` replaces everything; `createElement` adds.

### 5. CSS Class Toggling
```js
element.classList.add('hidden')
element.classList.remove('hidden')
element.classList.toggle('hidden')   // adds if absent, removes if present
element.classList.contains('hidden') // true/false
```

### 6. Math.random() and Number Tricks
```js
Math.random()           // 0 to 0.999...
Math.floor(x)           // round down
(255).toString(16)      // 'ff'
'f'.padStart(2, '0')    // '0f'
```

### 7. Template Literals
```js
const hex = '#ff0000'
element.innerHTML = `<span style="background: ${hex}"></span>${hex}`
```

### 8. Event Delegation (Bonus Concept)
Instead of adding a listener to every list item, add ONE listener to the parent:
```js
historyList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    applyColor(e.target.dataset.color)
  }
})
```
This is a very important performance pattern. Look it up.

---

## Your Tasks (in order)

- [ ] Get random color button working — just changes background
- [ ] Update the label with the current hex
- [ ] Build the history array and `renderHistory()` function
- [ ] Clicking a history item re-applies that color
- [ ] Toggle palette on/off with button
- [ ] Render palette swatches from the `PALETTE_COLORS` array
- [ ] Clear history button works

### Bonus Tasks
- [ ] Limit history to 10 items
- [ ] Auto-detect light/dark bg and change text color
- [ ] Copy hex to clipboard on history item click

---

## Common Mistakes to Avoid

| Mistake | What actually happens | Fix |
|--------|----------------------|-----|
| Using `innerHTML +=` in a loop | Old nodes lose their event listeners | Use `appendChild` or rebuild fully |
| Mutating array while iterating | Skips items or infinite loops | Use a copy: `[...arr].reverse()` |
| `Math.random() * 255` for hex | Max value is 254.something | Use `16777216` (= 256³) |

---

## My Suggestions

1. **Split your code into small functions.** `applyColor()`, `renderHistory()`, `generateRandomHex()` — each does ONE thing. This is the Single Responsibility Principle. You'll hear it constantly in interviews.

2. **Understand `innerHTML` vs `createElement`.** Both work, but `innerHTML` has XSS risks when inserting user-provided data. For now, practice both; prefer `createElement` for dynamic data.

3. **The `data-*` attribute is a hidden gem.**
   ```html
   <li data-color="#ff0000">...</li>
   ```
   Then in JS: `element.dataset.color` → `"#ff0000"`. Clean way to attach data to DOM elements.

4. **Think about state.** The `history` array IS your state. Your UI is just a *reflection* of that array. This is foundational React thinking — start training your brain for it now.

---

## After You're Done — Write in your REFLECTION.md

- What is the difference between `innerHTML` and `createElement`?
- How does `Math.random()` work — can it ever return exactly 1?
- What does `classList.toggle()` do exactly?
- What was the bug that took you the longest to fix?
