// ============================================================
//  CHARACTER COUNTER — app.js
// ============================================================

const MAX_CHARS = 280

// ── STEP 1: Grab DOM elements ────────────────────────────────
// textInput (textarea), charCount, wordCount, lineCount,
// progressBar, statusBadge, copyBtn, clearBtn


// ── STEP 2: The main update function ─────────────────────────
// Write a function called `updateStats()`.
// It reads textInput.value and:
//
// a) CHAR COUNT
//    chars = textInput.value.length
//    Display in #charCount
//
// b) WORD COUNT
//    Split the text by whitespace, filter out empty strings.
//    Hint: '  hello   world  '.trim().split(/\s+/)
//    If the textarea is empty, word count should be 0, not 1.
//
// c) LINE COUNT
//    Split by '\n' — each newline is a new line.
//    Even an empty textarea has 1 "line" (the cursor line).
//    But show 0 when empty.
//    Hint: text.split('\n').length
//
// d) PROGRESS BAR
//    percent = (chars / MAX_CHARS) * 100
//    Set progressBar's width: progressBar.style.width = percent + '%'
//
// e) COLOR STATE (add/remove CSS classes)
//    < 70%  of MAX_CHARS  → no extra class (just default purple)
//    70–89% of MAX_CHARS  → add class 'warn'  (yellow)
//    90%+   of MAX_CHARS  → add class 'danger' (red)
//    Use classList.remove + classList.add pattern.
//
// f) STATUS BADGE text + class
//    0 chars        → "Ready"   (no class)
//    1–195 chars    → "Good"    class: 'ok'
//    196–251 chars  → "Warning" class: 'warn'
//    252–280 chars  → "At Limit" class: 'danger'


// ── STEP 3: Wire the 'input' event ───────────────────────────
// Attach an 'input' event listener to textInput.
// Every keystroke calls updateStats().
// 'input' fires on every character change (paste, cut, type).


// ── STEP 4: Copy button ──────────────────────────────────────
// Use: navigator.clipboard.writeText(textInput.value)
// This returns a Promise.
// On success (.then): briefly change copyBtn.textContent to 'Copied!'
//   then restore it to 'Copy' after 1.5s (use setTimeout).
// On failure (.catch): show 'Failed' and restore.


// ── STEP 5: Clear button ─────────────────────────────────────
// Set textInput.value to '' then call updateStats().
// Also focus the textarea: textInput.focus()


// ── STEP 6: Call updateStats() once on load ──────────────────
// So the UI is in sync with any pre-filled text.
// (Also useful if browser auto-fills the textarea.)
updateStats()


// ── BONUS CHALLENGES ─────────────────────────────────────────
// 1. Add a "reading time" estimate: ~200 words/minute.
//    Display: "~X min read"
// 2. Highlight the textarea border red when chars > 250.
//    Add/remove a CSS class on the textarea itself.
// 3. Add a keyboard shortcut: Ctrl+Enter copies the text.
//    Hint: listen for 'keydown' on document,
//          check e.ctrlKey && e.key === 'Enter'
