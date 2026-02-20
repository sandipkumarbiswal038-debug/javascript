//Array Methods
//map
//Creates a new array with the results of some operation. The value its callback returns are used to form new array

//arr.map(callbackFnx(value,index,array))


//let newArr = arr.map((val)=> {
//  return val*2;    
//})

{let nums = [3, 4, 5, 6];

nums.map((val) => {
    console.log(val);
});}

{let nums = [3, 4, 5, 6];

let newArr = nums.map((val) => {
    return val*val;
});

console.log(newArr);}

//Array methods
//Filter
//creates a new array of elements that give true for a condition/filter
//Eg: all even elements

//let newArr = arr.filter( (val) => {
//  return val % 2 == 0;    
//})

{let arr = [1, 2, 3, 4, 5, 6, 7];


let evenArr = arr.filter((val) => {
    //return val % 2 === 0;
    return val > 3;
});

console.log(evenArr);}

//REDUCE
//performs some operations & reduces the array  to a single value. It returns the single value.

{let arr = [1, 2, 3, 4];

const output =  arr.reduce((res, curr) => {
   return res + curr;
});

console.log(output);} //10

//largest number
let arr = [23, 45, 66, 75, 53, 24];

const output = arr.reduce((prev, curr) => {
    return prev > curr ? prev : curr;
});

console.log(output);