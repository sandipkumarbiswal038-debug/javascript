//loops in JS
//loops are used to execute a piece of code again & again

//for loop
{for (i = 1; i<=10; i++) {
    console.log("kanha");
}}

//calulate sum of 1 to 10
{let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum = sum + i;
}
console.log("sum = ",sum);}

// infinite loop
// for (i = 1; i >= 0; i++) {
//     console.log("kanha");
// }

//while loop
{let n = 1;
while(n<=5) {
    console.log("n = ",n);
    n++;
}}

//do while loop
let n = 1;
{do {
    console.log("sandip");
    n++;
} while(n <= 10);
}

//for of loop
{let str = "sandipakumarbiswl";

let size = 0;
for (let i of str) {
    console.log("i = ",i);
    size++;
}
console.log("string size = ", size)}

//for in loop
{let student = {
    name: "Sandip Kumar Biswal",
    age: 21,
    cgpa: 8.5,
    ispass: true
};

for(let key  in student) {
    console.log("key=", key, "value=", student[key]);
}}


