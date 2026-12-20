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

//splice remove that splice from the original array
console.log("B ",myArray);
const myn2 = myArray.splice(1,3);
console.log("c ", myArray);
console.log(myn2); //[1,2,3]

//ARRAY PART TWO
const marvel_heros = ["thor", "ironman","spiderman"]
const dc = ["superman","flash","batman"]
marvel_heros.push(dc);
console.log(marvel_heros);

// concat use =>  this merge the two array and create two more arrays into single individual array
const allheros = marvel_heros.concat(dc);
console.log(allheros);

// spread operator =>  this all spead two different operators
const all_new_heros = [...marvel_heros, ...dc]
console.log(all_new_heros);

// flat operator is used to flat the array inside array and in .flat(give depth)
const anotherArray = [1, 2, 3, [4 , 5, 6], 7 , [8 ,9]]
const real_array_array = anotherArray.flat(Infinity);
console.log(real_array_array);


console.log(Array.isArray("hitesh"))

//from operator convert the values in the array elememts
console.log(Array.from("Hitesh"));
console.log(Array.from({name: "hitesh"})) // interseting


// of also create the array by passing the value to the .of function
score1 = 100;
score2 = 200;
score3 = 300;
console.log(Array.of(score1,score2,score3));