// // const name = "Madhav Sharma";
// // const repoCount = 34;
// // console.log(name + " " +repoCount + "repoCount");

// // console.log(`Hello my name is ${name} and my repo count ${repoCount}`);

const gameName = new String('hitesh-fc');

// //String Methods //
// console.log(gameName[0]);
// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(2));
// console.log(gameName.indexOf(t));

//Substring (only positive start);
const newString = gameName.substring(0,4);
console.log(newString); 

//slicing (only positive value);
const anotherString = gameName.slice(-8,4);
console.log(anotherString);

//trim and replace method (remove trailing space before and after);
const NewString = "  Madhav  ";
console.log(NewString);
console.log(NewString.trim());

const url = "https://hitesh.com/hitesh__chaoudaxry";
console.log(url.replace('__', "--"));

// includes and split
console.log(url.includes('sundar'));
console.log(url.includes('hitesh'));

console.log(gameName.split('-')); //Result = ['hitesh' , 'fc'];