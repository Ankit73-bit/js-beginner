// ============================================================
//  CHARACTER COUNTER — app.js
// ============================================================

const MAX_CHARS = 280

// ── STEP 1: Grab DOM elements ────────────────────────────────
// textInput (textarea), charCount, wordCount, lineCount,
// progressBar, statusBadge, copyBtn, clearBtn
const textInput = document.getElementById("textInput");
const progressBar = document.getElementById("progressBar");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const lineCount = document.getElementById("lineCount");
const statusBadge = document.getElementById("statusBadge");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const textarea = document.querySelector('textarea');
const estimateTime = document.getElementById('estTime');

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
function estTime(wordCount) {
    if (wordCount === 1) {
        return estimateTime.textContent = `0 sec`
    }
    // why 200 ? becasue 200 words = 1 min in short 200 words/min avg read time
    const readingTime = wordCount/200;
    const totalTime = readingTime * 60

    if (readingTime < 1) {
        estimateTime.textContent = `${totalTime.toFixed(2)} sec`
    } else {
        estimateTime.textContent = `${totalTime.toFixed(2)} min`
    }
}

function updateStats(text) {
    // char count
    const char = text.value.length;
    charCount.textContent = char;

    // word count
    const words = text.value.trim().split(/\s+/)
    
    if (words[0] === '') {
        wordCount.textContent = 0
    } else {
        wordCount.textContent = words.length
    }

    estTime(words.length)

    // line count
    const lines = text.value.split('\n');
    if (lines[0] === "") {
        lineCount.textContent = 0;
    } else {
        lineCount.textContent = lines.length;
    }
    

    // progress bar 
    const percent = (char / MAX_CHARS) * 100;
    progressBar.style.width = percent + '%';

    if (char < 70/100 * MAX_CHARS) {
        progressBar.classList.remove("danger");
        progressBar.classList.remove("warn");
    } else if (char >= 70/100 * MAX_CHARS && char <= 89 /100 * MAX_CHARS){
        progressBar.classList.remove("danger")
        progressBar.classList.add("warn")
    } else if (char >= 90/100 * MAX_CHARS) {
        progressBar.classList.remove("warn");
        progressBar.classList.add("danger");
    }

    if (char > 250) {
        textarea.classList.add('at-limit');
        
    } else {
        textarea.classList.remove('at-limit')
    }

    // Status Badge
    if (char === 0) {
        statusBadge.classList.remove("ok");
        statusBadge.classList.remove("warn");
        statusBadge.classList.remove("danger");
        statusBadge.textContent = "Ready"
    } else if (char >= 1 && char <= 195) {
        statusBadge.classList.remove("warn");
        statusBadge.classList.add("ok")
        statusBadge.textContent = "Good"
    } else if (char >= 196 && char <=251) {
        statusBadge.classList.remove("ok")
        statusBadge.classList.remove("danger")
         statusBadge.classList.add("warn");
        statusBadge.textContent = "Warning";
    } else if (char >= 252 && char <= 280) {
        statusBadge.classList.remove("warn")
        statusBadge.classList.add("danger");
        statusBadge.textContent = "At Limit";
    }
}


// ── STEP 3: Wire the 'input' event ───────────────────────────
// Attach an 'input' event listener to textInput.
// Every keystroke calls updateStats().
// 'input' fires on every character change (paste, cut, type).
textInput.addEventListener('input', () => {
    updateStats(textInput)
})

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        navigator.clipboard.writeText(textInput.value)
    }
})

// ── STEP 4: Copy button ──────────────────────────────────────
// Use: navigator.clipboard.writeText(textInput.value)
// This returns a Promise.
// On success (.then): briefly change copyBtn.textContent to 'Copied!'
//   then restore it to 'Copy' after 1.5s (use setTimeout).
// On failure (.catch): show 'Failed' and restore.
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(textInput.value).then(
        () => {
            copyBtn.textContent = 'Copied!'
            setTimeout(() => {
                copyBtn.textContent = 'Copy'
            }, 1500)
        }
    ).catch((err) => {
        copyBtn.textContent = 'Failed'
        console.error(err)
        setTimeout(() => {
            copyBtn.textContent = 'Copy'
        }, 1500)
    }) 
})

// ── STEP 5: Clear button ─────────────────────────────────────
// Set textInput.value to '' then call updateStats().
// Also focus the textarea: textInput.focus()
clearBtn.addEventListener('click', () => {
    textInput.value = ''
    updateStats(textInput)
    textInput.focus()
})

// ── STEP 6: Call updateStats() once on load ──────────────────
// So the UI is in sync with any pre-filled text.
// (Also useful if browser auto-fills the textarea.)
updateStats(textInput)


// ── BONUS CHALLENGES ─────────────────────────────────────────
// 1. Add a "reading time" estimate: ~200 words/minute.
//    Display: "~X min read"
// 2. Highlight the textarea border red when chars > 250.
//    Add/remove a CSS class on the textarea itself.
// 3. Add a keyboard shortcut: Ctrl+Enter copies the text.
//    Hint: listen for 'keydown' on document,
//          check e.ctrlKey && e.key === 'Enter'