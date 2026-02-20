//The change in state of an object is known as an Event
//Events are fired to notify code of "intertesting changes" That may affect code execution.

//Mouse events(click, double click etc.)
//Keyboard events (keypress, keyup, keydown)
//Form events(submit etc.)
//Print event & many more


// Event Handling in JS
// Node.event = () => {
//     //handle here
// }
//  let btn1 = document.querySelector("#btn1");

//  btn1.onclick = () => {
//     console.log("btn1 was clicked");
//     let a = 25;
//     a++;
//     console.log(a);//26
//  };

 let div = document.querySelector("div");

 div.onmouseover = () => {
    console.log("you are inside the div");
 };

//Event Object
//It is a special object that has details about the event.
//All event handlers have access to the Event Object's properties and methods.

// node.event = (e) => {
//     //handle here
// }

// e.target, e.type, e.clientX, e.clientY

let btn1 = document.querySelector("#btn1");

// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
// };

//Event Listeners

//node.addEventListener(event, callback)
//node.removeEventListener(event, callback)

//Note : the callback reference should be same to remove

btn1.addEventListener("click", (evt) => {
    console.log("button1 was clicked - handler1 ");
    console.log(evt);
    console.log(evt.type);
});

btn1.addEventListener("click", ()=>{
    console.log("button1 was clicked - handler2");
});

const handler3 = ()=>{
    console.log("button1 was clicked - handler3");
};

btn1.addEventListener("click", handler3);

btn1.addEventListener("click", ()=>{
    console.log("button1 was clicked - handler4");
});

btn1.removeEventListener("click", handler3);