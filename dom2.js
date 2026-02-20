//DOM Manipulation
//Attributes
//getAttribute(attr) //to get the attribute

//setAttribute(attr, value) //to set the attribute val th

//style
//node.style

//let div = document.querySelector("div");
//console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "newClass"));

// let div = document.querySelector("div");

// div.style.backgroundColor = "purple";
// div.style.fontSize = "26px";
// div.innerText = "Hello!";

//Inserts Elements
//node.appen(el) //adds at the end of node(inside)
//node.prepend(el) //adds at the start of node(inside)
//node.before(el) //adds before the node(outside)
//node.after(el) //adds after the node(outside)

//Delete Element
//node.remove() //removes the node

let newBtn = document.createElement("button");
newBtn.innerText = "click me!";
console.log(newBtn);

let div = document.querySelector("div");
div.prepend(newBtn);

let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>Hi, I am new!</i>";

document.querySelector("body").prepend(newHeading);

let para = document.querySelector("p");
para.remove();