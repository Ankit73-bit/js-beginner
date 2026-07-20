It took me 3Hrs to complete this project, and here what I learned:

1. Well honestly I have almost forgot everything in JavaScript.
2. selected the DOM elements was not the hard part.
3. Well I didnt use the parseInt(),
   - but yeah I search it up and note down here let me tell you what I learn Number() will convert the string into the number for ex Number("50") => 50.
   - For the decimal part I have to search that online like what to do to throw error if user enters a decimal number so we are checking the number % 1 === 0 with that we will know if the user enter a whole number or decimal. for ex 7 % 1 === 0 is true but 7.5 % 1 === 0 return false
   - I only use let for the tip value since in the bonus challenge we are adding the preset values so use can choose one of them and because of that we have to use the let since we cant write to the constant variable.
   - I have learn the elment.style.
4. About the calculation part I write the calculation from your's because you have written them in instruction and I know this is my fault but in the next project if there is some thing like any logic is written by you I will try not to look and copy until I create by myself.
5. The hardest part was for me is the creating the tip preset value, where I learn the "parentElement", well i did the logic mostly correct but got stuck in here like whatever I do I was not getting the value tip input after trying and searching I didnt found the solution my self and found the problem which was the parentElement, because I was trying to read the inner span html but I got to know that I can't read the value directly without parentElement.
6. Also I was first trying the loop apporach which worked to by creating the tipValue array like tipPresetsValue = [10, 15, 18, 20] and then using for loop for showing the tip presets buttons in the html by using the innerAdjecentHTML. but got stuck in how will I add the event listner how can I read the each value, well I tried this for time but didnt work so dropped and go for the hardcoded part.
7. There are lot of things I learn and lot of mistake I did.
