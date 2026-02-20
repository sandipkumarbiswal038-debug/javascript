//Print all even numbers from 0 to 100.
for(let num=0; num<=100; num++) {
if(num%2 === 0) { //even number
// if(num%2 !== 0) { //odd number
    console.log("num = ", num);
} else {
 }
}

//Create a game where you start with any random game number.Ask the user to keep guessing the game number untill the user enters correct value.
let gameNum = 25;

let userNum = prompt("Guess the game number : ");
while(userNum != gameNum) {
   userNum = prompt("You entered wrong number. Guess again : ");
} 

console.log("congratuations, you entered the right number");

//Prompt the user to enter their fill name. Generate a username for them based on the input.Start username with @, followed by their full name and ending with the fullname length.

// eg: user name = "sandipbiswal", username should be"@sandipbiswal12"

let fullName = prompt("Enter your fullname without space");

let username = "@" + fullName  + fullName.length;
console.log(username);
25

//For a given array with marks of students -->[85, 97, 44, 37, 76, 60] Find the average marks of the entire class.
let marks =[85, 97, 44, 37, 76, 60];

let sum = 0;
for(let val of marks) {
    sum += val;
}
let avg = sum / marks.length;
console.log(`avg marks of the class = ${avg}`);