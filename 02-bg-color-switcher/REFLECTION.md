- What is the difference between `innerHTML` and `createElement`?
1. If we want to write the lot of html code which is mostly going to be static here we can use innerHTML which make things easy to write, but in case of 1.createElement we have to write a lot of code.
2. the main problem with innerHTML is that it loses the old value with the new value where createElement does not lose this old value and we can easily append the child element and can access it too.

- How does `Math.random()` work — can it ever return exactly 1?
0 <= Math.random() < 1, so the answer is no, we cant return exactly 1 but we can get the number close to it which is 0.99999999.

- What does `classList.toggle()` do exactly?
It works kind of On/Off switch where instead add doing classList.add and then classList.remove we can easily use the classList.toggle()

- What was the bug that took you the longest to fix?
changing the text color based on background color, well this was the new concept for me and I was actually curious about this when I look at the other websites I thoght like how did they do it, and here I first time apply this feature which was great learning, with the help of luminance so we have to first convert the hex => RGB if we are working with hex and then we will extract the RGB values and add this into the luminance formula and if the luminance > 186 means the background is light else background is dark and based on that we will change the text color, interesting right!!!!