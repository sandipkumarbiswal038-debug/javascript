//Functions in JS
//Block of code that performs a specific task, can be invoked whenever needed
{function myFunction() {
    console.log("welcome to NIIS college");
    console.log("we are learning JS");
}

myFunction();}

//Function -> 2 numbers, sum
{function sum(a, b) {
    console.log(a + b);
}

sum(2, 0);}

//Arrow Functions
//Compact way of writing a function

//sum function
{function sum(a, b) {
    return a + b;
}

const arrowSum = (a, b) => {
    console.log(a + b);
};}



//multiplication function
{function mul(a, b) {
    return a * b;
}

const arrowmul = (a, b) => {
    return a * b;
};}


//forEach Loop in Arrays
//arr.forEach(callBackFunction)
{let arr = [1, 2, 3, 4, 5];

arr.forEach(function printval(val) {
    console.log(val);
});}

{let arr = ["odisha", "mumbai", "delhi", "pune"];

arr.forEach((val, idx) => {
    console.log(val.toUpperCase(), idx);
});}

