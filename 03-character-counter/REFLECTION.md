- What's the difference between `input`, `keydown`, and `change` events?
1. we use the `input` to get the input value from the input, textarea. And it fires on every stroke.
2. we use the `keydown` when we want to know which key is user pressing and with that we can do lot of cool stuff like we can give the instruction like by pressing the ctrl+enter you can copy the text or something. if fires on every keypress
3. so change is useful if you want the value after doing something for ex if I type my name then it will not show anything until I click elsewhere outside the input field, after that we will get the value unlike the input event which fires on every stroke.

- How does `.split(/\s+/)` differ from `.split(' ')`?
so .split(/\s+/) check the tab and newlines too along with whitespace which leads to remove all the whitespace on the other hand .split(' ') only recognize the whitespace and will only remove that so user will not recieve the expected result.

- What is a Promise? Describe it in your own words based on what you saw.
It defines when the thred is block by something and the other code will not execute until the thread is completed for ex setTimeout, navigator which blocks the thread, in this case we use Promise by either .then() and .catch() where we use .then() to resolve the promise and if it is rejected then .catch() comes to play for understand what goes wrong, in short it throws the error.

- What was one edge case you didn't think of initially?
actually to be honest since you have given the steps in all the app.js, I am not thinking anything else but yeah I'm trying to solve the almost all the edge cases that will come to my mind for ex if what if the value is null undefined, also in this project the input show the value 1 on empty string that becomes the edge case too.