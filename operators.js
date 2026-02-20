// Operators In JS
// used to perform some operation on Data

// Arithmetic Operators
// +, -, *, /
{let a = 5;
let b = 2;

console.log("a = ", a, "& b = ", b);
console.log("a + b = ",a + b);
console.log("a - b = ",a - b );
console.log("a * b = ",a * b);
console.log("a / b = ",a / b);
// -modulus
console.log("a % b = ",a % b);
// -Exponentiation
console.log("a ** b = ",a ** b);} //25
// -Increment
// -Decrement

//Unary Operator
{let a = 8;
let b = 5;
console.log("a = ", a, "& b = ", b);
// a = a + 1;

console.log("a--",a--);
console.log("a = ",a);
}

// Assignment operators 
{let a = 8;
let b = 5;
let c = 6;
let d = 4;
let e = 9;

a += 4; //a = a + 4
console.log("a = ", a); //12

b -= 5; // b = b - 5
console.log("b = ", b); //0

c *= 5; // c = c * 5
console.log("c = ", c); //30

d /= 2; // d = d / 2
console.log("d = ", d); //2

e %= 9; // e = e % 2
console.log("e = ", e);} //0

//Comparison operators
{let a = 8;
let b = 4;

console.log("8 == 4", a == b); //false
console.log("8 != 4", a != b); //true
console.log("8 === 4", a === b); //false
console.log("8 !== 4", a !== b);} //true

{let a = 5;
let b = 3;

console.log("5 > 3", a > b); //true
console.log("5 >= 3", a >= b); //true
console.log("5 < 3", a < b); //false
console.log("5 <= 3", a <= b);} //false

// logical Operators
{let a = 5;
let b = 3;

let cond1 = a > b; //true
let cond2 = a === 5; //true
console.log("cond1 && cond2",cond1 && cond2);
console.log("cond1 || cond2",cond1 || cond2);
console.log("!(a < b)", !(a < b));} //true

// Conditional Statements

// if Statement
{let age = 18;

if(age >= 18) {
    console.log("you can vote");
}

if (age < 18) {
    console.log("you can't vote");
}}

// example-2
{let mode = "light";
let color;

if(mode === "dark") {
    color = "black";
}

if(mode === "light") {
    color = "white";
}

console.log(color);}

//if-else Statements
{let mode = "dark";
let color;

if(mode === "dark") {
    color = "black";
} else {
    color = "white";
}

console.log(color);}
 
//example-2
{let age = 16;

if(age >= 18) {
    console.log("vote");
} else {
    console.log("not vote");
}}

//example-3

{
let num = 5;
    if(num % 2 === 0) {
    console.log(num,"is even");
} else {
    console.log(num,"is odd");
}}

// else-if statements
{let mode = "blue";
let color;

if(mode === "dark") {
    color = "black";
} else if(mode === "blue") {
    color = "light blue";
} else if(mode === "green") {
    color = "light green";
} else {
    color = "white";
}

console.log(color);}

//Ternary Operators
{{
let age = 5;

let result = age >= 18 ? "adult" : "not adult";
console.log(result);}

let num = prompt("Enter a number:");

if(num % 5 == 0) {
    console.log(num, "is a multiple of 5");
} else {
    console.log(num, "is not a multiple of 5");
}}

//write a code which can give grades to students accroding to their scores:
// .90-100,A
// .70-89,B
// .60-69,C
// .50-59,D
// .0-49,E

{let score = 50;
let grade;

if(score >= 90 && score <= 100) {
    grade = "A";
} else if(score >= 70 && score <= 89) {
    grade = "B";
} else if(score >= 60 && score <= 69) {
    grade = "C";
} else if(score >= 50 && score <= 59) {
    grade = "D";
} else if(score >= 0 && score <= 49) {
    grade = "E";
}

console.log(grade);}
