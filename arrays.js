//Arryas in JS
//create a array

{let marks = [98, 90, 76, 53, 43];
console.log(marks);
console.log(marks.length); //property

let heroes = ["iroman", "hulk", "thor", "spiderman", "doctorstrange","antman"];
console.log(heroes);}


//Array indices
{let arr = [34, 56, 23, 56, 78];
arr[2]= 55;
console.log(arr);}


//Looping over an array
{let heroes = ["iroman", "hulk", "thor", "spiderman", "doctorstrange","antman"];
for(let i=0; i<heroes.length; i++)
console.log(heroes[i]);

//for of
for(let hero of heroes) {
    console.log(hero);
}}


//Arrays Methods
//push() : add to end

{let foodItems = ["banana", "Apple", "Stubery", "Potato"];
foodItems.push("Mango", "Orange");
console.log(foodItems);}

//pop(): delete from end & return
{let foodItems = ["banana", "Apple", "Stubery", "Potato"];
console.log(foodItems);
let deletedItem = foodItems.pop();
console.log(foodItems);
console.log("deleted", deletedItem);}

//toString() : converts array to string
{let foodItems = ["banana", "Apple", "Stubery", "Potato"];
console.log(foodItems);
console.log(foodItems.toString());
console.log(foodItems);}

//Concat(): joins multiple arrays & return result
{let marvelHeroes = ["Ironman", "Doctorstrange", "Thor", "Hulk"];
let dcHeroes = ["Superman", "Batman"];
let indianHeroes = ["Shaktiman", "Krish"];

let heroes = marvelHeroes.concat(dcHeroes, indianHeroes);
console.log(heroes);}

//unshift() : add to start
{let marvelHeroes = ["Ironman", "Doctorstrange", "Thor", "Hulk"];
marvelHeroes.unshift("Antman");
console.log(marvelHeroes);}

//shift : delete from start & return 
{let marvelHeroes = ["Ironman", "Doctorstrange", "Thor", "Hulk"];
let val = marvelHeroes.shift();
console.log("deleted", val);}

//Slice() : returns a piece of the array
//          slice(startIdx, endIdx)
{let marvelHeroes = ["Ironman", "Doctorstrange", "Thor", "Hulk"];
console.log(marvelHeroes);
console.log(marvelHeroes.slice(0, 2))}

//Splice() : change original array(add, remove, replace)
//             splice(startIdx, delCount, newEl1...)
let arr = [1, 2, 3, 4, 5, 6, 7];
arr.splice(0,2,101,102);
console.log(arr);