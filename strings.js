// Strings in JS
//string is a seqence of characters used to represent text

{let str = "Sandip";

console.log(str[1]);} //a

//Template Literals
//note - \n = next line
//note - \t = tab space
{let specialString = `This is a templete literal ${1+2+3}`;
console.log(specialString);}

{let obj = {
    item: "pen",
    price: 10,
};

let output = `The cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);}

{
    let str = "Sandip\nBiswal"; //13
    console.log(str.length);
}

//String Methods in JS

{let str = "SandipkumarBiswal";
// str = str.toUpperCase();
str = str.toLowerCase();
console.log(str);}

{let str = "     Sandip Biswal  JS   ";
console.log(str.trim());}
 
// str.slice(start, end?) //Returns part of string
{let str = "01234567";
console.log(str.slice(2, 5));}

// str1.concat(str2) //joins str2 with str1
{let str1 = "Sandip";
let str2 = "College";
let result = str1.concat(str2);
// let result = str1 + str2;
console.log(result);}

//str.replace(searchVal, newVal)
{let str = "hello";

console.log(str.replace("h", "y"));}

//str.charAt(idx)
let str = "ILOVEJS";
console.log(str.charAt(3)); //V