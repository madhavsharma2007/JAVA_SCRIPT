//HANDLING SO MANY PROPERTIESOF THE OBJECTS THIS IS ABOUT ALL THE THINGS;

// const descripter = Object.getOwnPropertyDescriptor(Math, "PI");

// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5;
// console.log(Math.PI);

//EXAMPLE 2
const chai = {
    name : "ginger chai",
    price : 250,
    isAvaliable : true
}
// console.log(chai);
// console.log(Object.getOwnPropertyDescriptors(chai));
// Object.defineProperty(chai, 'name', {
//     writable: false, enumerable: false
// });
// console.log(Object.getOwnPropertyDescriptors(chai));

//BY LOOPING
for(let [key, value] of Object.entries(chai)){
    if (typeof value !== 'function'){
    console.log(`${key} : ${value}`);
    }
}