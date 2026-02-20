//Create a function using the "function" keyword that takes a String as an argument & returns the number of vowels in the string.
{function countVowels(str) {
    let count = 0;
    for(const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }
    console.log(count);
}}

//For a given array of numbers, print the square of each value using the forEach loop.
let nums = [2, 3, 5, 7, 9];

nums.forEach((num) => {
    console.log(num * num); // num**2
});