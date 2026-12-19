//ARRAY
// in array you can store multiple types of array, mixed data, array are not associative.
// shallow copies share same copies and deep copies are not sharing the same copies.

const Heros = ["shaktiman" , "naagraj"]
const myArray = [0,1,2,3,4,5,6,7,8,10]
console.log(myArray[0])

//another way of declaring the array
const Array2 = new Array(1,2,3,4,5,6)
console.log(Array2)

// push adds the new number in the last 
Array2.push(7)
console.log(Array2)


// pop remove the number if no value it removes last digit or index given in it they changes
Array2.pop(7)
console.log(Array2)

// unshit is used to add new number in the beginning of the array
Array2.unshift(9)
console.log(Array2)

// shift removes the number which is the beginning of the array
Array2.shift()
console.log(Array2)

// Some another methods in java script
console.log(myArray.includes(9));
console.log(myArray.indexOf(10));

// .join => changed into the string type and also binded it
const newArr = myArray.join();
console.log(myArray);
console.log(newArr);

// slice and splice method for the interview
console.log("A ", myArray);
const myn1 = myArray.slice(1,3);
console.log(myn1); //[1,2]

//splice
console.log("B ",myArray);
const myn2 = myArray.splice(1,3);
console.log("c ", myArray);
console.log(myn2); //[1,2,3]