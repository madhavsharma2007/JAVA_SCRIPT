//PRIMITIVE AND NON PREMITIVE LANGUAGE TYPES//
//Primitive:
/* 
7 types are ...
String
Number
Boolean
null
undefined
Symbol
BigInt
*/

// const score = 100;
// const scoreValue = 100.03

// const isLoggedIn = false;
// const outsideTemp = null;
// let userEmail;

// let id = Symbol('123');
// let anotherId = Symbol('123');
// console.log(id === anotherId);


// BigInt DataTypes representation
// const bigNumber = 34525789650n
// console.log(typeof bigNumber)


// Reference (Non primitive)
// Array, Object, Functions

//array
// const heros = ["shaktiman", "naagraj", "doga"]

//object
// let myObj ={
//     name: "manmeet singh",
//     age : 22,
// };

//function
// const myFunction = function(){
//     console.log("Hello World");
// };

/*******************************************************/
// STACK (Primitive) they all comes in stack you can sya it as copy AND HEAP (Non-Primitive) we get the referec we did the changes in the original values THESE ARE WAY TO PLAY WITH MEMEORY AND HOW MEMORIES ARE WORKING WITH IT:
let myYoutubeName = "HiteshChaudhary";
let anotherName = myYoutubeName;
anotherName = "chaiaurcode";

console.log(myYoutubeName);
console.log(anotherName);

let userOne = {
    email: "user@google.com",
    upi: "user@ybl",
}

let userTwo =  userOne;

userTwo.email = "hitesh@email.com";
console.log(userOne.email);
console.log(userTwo.email);