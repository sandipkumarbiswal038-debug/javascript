//DOM
//Starter Code
//<style>tag connects HTML with CSS
//<script>tag connects HTML with js


//DOM Manipulation
//Selecting with id
//document.getElementById("myId")

//Selecting with class
//document.getElementsByClassName(""myClass")

//Selecting with tag
//document.getElementsByTagName("p")

let heading = document.getElementById("heading");
console.dir(heading);

let headings = document.getElementsByClassName("heading-claas");
console.dir(headings);
console.log(headings);

let parahs = document.getElementsByTagName("p");
console.dir(parahs);

//DOM Manipulation
//Query Selector

//document.querySelector("myId / myClass / tag")
//returns first element

//document.querySelectorAll("myId / myClass / tag")
//returns a NodeList

let firstEl = document.querySelector("p"); //1st element
console.dir(firstEl);

let allEl = document.querySelectorAll("p"); //All element
console.dir(allEl);

//Properties
//tagName : returns tag for element nodes
//innertext : returns the text content of the element and all its children
//innerHTML : returns the plain text or HTML contents in the element
//textContent : returns textual content even for hidden elements

