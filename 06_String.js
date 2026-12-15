// // const name = "Madhav Sharma";
// // const repoCount = 34;
// // console.log(name + " " +repoCount + "repoCount");

// imnstead of using the double comma's we shoould go with the backticks.
// // console.log(`Hello my name is ${name} and my repo count ${repoCount}`);

const gameName = new String('hitesh-fc');

// //String Methods //
// console.log(gameName[0]); //this is case of the indexing.
// console.log(gameName.__prototype__);
// console.log(gameName.length); //length the number of the element in the new game.
// console.log(gameName.toUpperCase()); //not changed the original value.
// console.log(gameName.toLowerCase());
// console.log(gameName.charAt(2)); // to find the charater atr the position.
// console.log(gameName.indexOf(t)); // to find the number where that character is placed.

//Substring (only positive start);
const newString = gameName.substring(0,4); // one start number and one end number
console.log(newString); 

//slicing (not only positive value you can also give the negative value);
const anotherString = gameName.slice(-8,4);
console.log(anotherString);

//trim and replace method (remove trailing space before and after);
const NewString = "  Madhav  ";
console.log(NewString);
console.log(NewString.trim());

//replace the value od the string with which you can replace it.
const url = "https://hitesh.com/hitesh__chaoudaxry";
console.log(url.replace('__', "--"));

// includes and split
console.log(url.includes('sundar'));
console.log(url.includes('hitesh'));

// based on specific you can change the string to the array method
console.log(gameName.split('-')); //Result = ['hitesh' , 'fc'];