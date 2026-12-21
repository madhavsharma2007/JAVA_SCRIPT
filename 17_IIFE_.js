//Immediately Invoked Function Expression (IIFE)

// function chai(){
//     console.log(`DB CONNECTED`);
// }
// chai();

// Method 2
(function chai(){
    console.log(`DB CONNECTED`);
})();

//first () function defination, second() this is the execution 
// global scope pollution create error so that we use effe to remove that pollution

( function aurchai(){
    console.log(`DB TWO CONNECTED`);
})();

//Method by solving the arrow function:
( (name) => {
    console.log(`DB CONNECTED THREE ${name}`);
})('Madhav');

