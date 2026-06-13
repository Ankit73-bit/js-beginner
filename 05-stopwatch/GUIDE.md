# Project 05 — Stopwatch

## What you're building
A stopwatch with Start/Stop/Reset controls and a **Lap** feature. The display shows `MM:SS:ms` (minutes, seconds, centiseconds). Laps are listed with their *split time* (time for that lap) and *total time*. The fastest and slowest laps are highlighted in green/red.

---

## Concepts you MUST know

### 1. setInterval & clearInterval
This is the core of any timer:
```js
// Start ticking every 10ms
const intervalId = setInterval(() => {
  // this runs every 10 milliseconds
}, 10)

// Stop it:
clearInterval(intervalId)
```
`setInterval` returns an ID. You *must* store it — you need it to stop the interval later.

**Important gotcha:** `setInterval` is not perfectly accurate. It can drift. For a real timer, you should track *elapsed time* using `Date.now()`, not just count ticks. You'll discover this naturally.

### 2. Date.now()
```js
const start = Date.now()  // milliseconds since Jan 1 1970
// ... time passes ...
const elapsed = Date.now() - start  // how many ms have passed
```
This is the *correct* way to measure elapsed time. Don't count interval ticks.

### 3. Modulo and Math for Time Formatting
Converting milliseconds to `MM:SS:ms`:
```js
const totalMs = 75430        // e.g. 75.43 seconds

const minutes = Math.floor(totalMs / 60000)
const seconds = Math.floor((totalMs % 60000) / 1000)
const centiseconds = Math.floor((totalMs % 1000) / 10)
```
Then pad each part with leading zeros:
```js
String(minutes).padStart(2, '0')    // '01'
String(seconds).padStart(2, '0')    // '15'
String(centiseconds).padStart(2, '0') // '07'
```

### 4. State Management with Multiple Variables
Your stopwatch needs several state variables:
```js
let intervalId = null     // stores the setInterval return value
let isRunning = false     // boolean: currently ticking?
let startTime = 0         // when the current run started (Date.now())
let elapsed = 0           // total ms accumulated (for pause/resume)
let laps = []             // array of lap elapsed-ms values
```
Understand *why* you need both `startTime` and `elapsed`. What's the difference?

### 5. Button State Management
The three buttons change their state depending on what's happening:
- Timer stopped → Start enabled, Lap disabled, Reset disabled
- Timer running → Start becomes "Stop", Lap enabled, Reset disabled
- Timer stopped after running → Start enabled, Lap disabled, Reset enabled

You'll need to write a function like `updateButtons(state)` that handles all of this.

### 6. Pause/Resume Pattern
When you pause, you don't just stop the interval — you *save how much time has passed* so you can resume from there:
```js
// On pause:
elapsed += Date.now() - startTime   // save accumulated time
clearInterval(intervalId)

// On resume:
startTime = Date.now()              // new reference point
intervalId = setInterval(tick, 10)
```

### 7. Finding Min/Max in Array
For fastest/slowest lap highlighting:
```js
const splits = laps.map((lap, i) => i === 0 ? lap : lap - laps[i-1])
const fastest = Math.min(...splits)
const slowest = Math.max(...splits)
```
The `...` is the *spread operator* — it turns an array into individual arguments.

---

## Your Tasks (in order)

- [ ] Wire Start button → start the interval, update display every 10ms
- [ ] Make Start toggle to "Stop" when running (add `.running` class)
- [ ] Wire Stop → pause the timer, save elapsed
- [ ] Wire Reset → clear everything back to zero
- [ ] Enable/disable Lap and Reset buttons correctly
- [ ] Wire Lap button → push current elapsed to `laps` array, render lap list
- [ ] Show `lapSection` after first lap
- [ ] Calculate split times and display them alongside total time
- [ ] Highlight fastest lap green, slowest red (re-run after each new lap)

### Bonus Tasks
- [ ] Add a "countdown timer" mode with a user-set duration
- [ ] Save laps to `localStorage` so they persist on page refresh
- [ ] Export laps as a `.txt` file using `Blob` + `URL.createObjectURL`

---

## Common Mistakes

| Mistake | Why it happens | Fix |
|--------|---------------|-----|
| Timer drifts / is inaccurate | Counting ticks instead of using `Date.now()` | Always use `Date.now() - startTime + elapsed` |
| Timer keeps running after Stop | Forgot to `clearInterval` | Always store and clear `intervalId` |
| Fastest/slowest doesn't update | Recalculating only at lap time, not on re-render | Recalculate every time you re-render the lap list |
| Resume starts from 0 | Forgot to add `elapsed` offset | On resume, calculate as `Date.now() - startTime + elapsed` |

---

## Key Insight — Why Date.now() Instead of Counting?

Say you use `setInterval(tick, 10)`. You'd expect 100 ticks per second. But JavaScript is *single-threaded*. If something else is running (a scroll event, a slow rendering), your interval gets delayed. After 60 seconds, your counter might show 58 seconds.

Instead, store `startTime = Date.now()` when you start, and always display `Date.now() - startTime`. The OS clock never drifts.

This pattern (using absolute timestamps instead of counters) is used in every production timer, animation, and game loop.

---

## My Suggestions

1. **Build `formatTime(ms)` as a pure utility function first.** Give it milliseconds, it returns `"MM:SS:ms"` string. Test it in the console before connecting it to the UI:
   ```js
   formatTime(0)      // "00:00:00"
   formatTime(1500)   // "00:01:50"
   formatTime(61000)  // "01:01:00"
   ```

2. **`padStart` is your friend.** It prevents `1:5:3` instead of `01:05:03`. Memorize it.

3. **Think about the pause/resume problem carefully.** It's a rite of passage. When you first try, you'll probably see the timer jump back to zero on resume. Figure out *why* and fix it — that "aha" moment is worth more than any tutorial.

4. **Fastest/slowest detection:** You need split times, not total times. Lap 1 split = `laps[0]`. Lap 2 split = `laps[1] - laps[0]`. Lap N split = `laps[N] - laps[N-1]`. Write a `getSplits()` helper.

5. **This project teaches you a mental model you'll use forever:** state variables → interval callback updates state → render function reads state → updates DOM. This is literally how React works.

---

## After You're Done — Write in your REFLECTION.md

- What is `setInterval`'s return value and why do you need to store it?
- What problem does `Date.now()` solve that counting ticks doesn't?
- How did you handle the pause/resume offset? Draw it out.
- What is the spread operator `...` and where did you use it?
- Did the fastest/slowest highlighting update correctly on every lap — what was tricky about it?
