# Project 03 — Character Counter

## What you're building
A textarea with live character count, word count, line count, a progress bar, and a status badge — all updating on every keystroke.

---

## Concepts you MUST know

### 1. The `input` Event
```js
textarea.addEventListener('input', () => {
  // fires every time the value changes
})
```
Different from `keydown` (fires before value updates) and `change` (fires only on blur). `input` is the right one for live updates.

### 2. String Methods
```js
str.length                 // character count
str.trim()                 // remove leading/trailing whitespace
str.split('\n')            // split by newline → array of lines
str.split(/\s+/)           // split by any whitespace
```
 
### 3. Array.filter()
```js
['hello', '', 'world', ''].filter(w => w !== '')
// → ['hello', 'world']
```
Essential for counting words: split by whitespace, filter out empty strings.

### 4. Conditional Logic with Multiple Branches
```js
if (chars === 0) {
  // ...
} else if (chars < 196) {
  // ...
} else if (chars < 252) {
  // ...
} else {
  // ...
}
```
Practice writing clean, exhaustive conditionals.

### 5. classList — Full Picture
```js
el.classList.add('warn')
el.classList.remove('warn', 'danger')   // remove multiple at once
el.classList.replace('warn', 'danger')
el.classList.toggle('hidden')
el.classList.contains('warn')           // true/false
```

### 6. Promises & .then/.catch
```js
navigator.clipboard.writeText('hello')
  .then(() => { console.log('copied!') })
  .catch((err) => { console.error(err) })
```
You don't need to fully understand Promises yet — just know the pattern. You'll go deep on them in a later project.

### 7. setTimeout
```js
setTimeout(() => {
  btn.textContent = 'Copy'  // runs after delay
}, 1500)                    // milliseconds
```
Used to restore button text after "Copied!" feedback.

### 8. Regex Basics
```js
/\s+/   // matches one or more whitespace characters
str.split(/\s+/)  // split on any whitespace
```
Don't go deep on regex now — just know this one pattern for splitting words.

---

## Your Tasks (in order)

- [ ] Wire the `input` event to an `updateStats()` function
- [ ] Display live character count
- [ ] Display word count (handle empty string — should show 0)
- [ ] Display line count
- [ ] Update progress bar width as a percentage
- [ ] Change progress bar color at 70% and 90%
- [ ] Update status badge text and class
- [ ] Copy button with clipboard API + "Copied!" feedback
- [ ] Clear button resets textarea and stats

### Bonus Tasks
- [ ] Reading time estimate
- [ ] Red border on textarea when near limit
- [ ] Ctrl+Enter keyboard shortcut for copy

---

## Common Mistakes

| Mistake | Effect | Fix |
|--------|--------|-----|
| `''.split(' ')` | Returns `['']` (length 1) not `[]` | Use `.trim()` first, then filter empties |
| `''.split('\n').length` | Returns 1 even when empty | Check `text.length === 0` separately |
| Not calling `updateStats()` on load | UI shows 0 but browser may have pre-filled text | Call once on page load |
| Forgetting to remove old classes | Ends up with both `warn` and `danger` | Always `classList.remove` both before adding |

---

## My Suggestions

1. **The `input` event is your best friend for live UX.** Every modern form-heavy UI uses it. Know it cold.

2. **Separating calculation from display is a good habit.**
   ```js
   function getWordCount(text) {
     if (!text.trim()) return 0
     return text.trim().split(/\s+/).length
   }
   ```
   Pure functions like this are easy to test and reuse.

3. **The clipboard API is async.** You'll see `.then()` and `.catch()` everywhere in real projects. Even though Promises are a later topic, this is a good first exposure. Pay attention to the *shape* of the pattern.

4. **Think about edge cases before you code:**
   - What if the user pastes 300 characters at once?
   - What if they paste an image? (It won't update value — test it)
   - What does word count mean for "  " (all spaces)?

---

## After You're Done — Write in your REFLECTION.md

- What's the difference between `input`, `keydown`, and `change` events?
- How does `.split(/\s+/)` differ from `.split(' ')`?
- What is a Promise? Describe it in your own words based on what you saw.
- What was one edge case you didn't think of initially?
