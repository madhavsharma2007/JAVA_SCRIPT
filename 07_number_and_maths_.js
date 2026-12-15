const score = 400;
console.log(score);

// explicitly your are confirming that your type is already confirmed
const balance = new Number(100);
console.log(balance);
console.log(typeof balance);

console.log(typeof balance.toString());

// toFixed is used as precision value for this case.
console.log(balance.toFixed(1));
// main precision way value must be between 1-21. value inside show till how many number length you hav to give precision

// const otherNumber = 23.8966;
// console.log(otherNumber.toPrecision(2)); //answer = 24

// const hundreds = 100000;
// console.log(hundreds.toLocaleString('en-IN'));


/* ***************************MATHEMATICS***************************** */
console.log(Math);
console.log(Math.abs(-4)); // only negative value change to the positive value
console.log(Math.round(8.4));

// if you want to control select the round value will be upper or lower;
console.log(Math.ceil(4.6)); // Means ---> 5 upper value

console.log(Math.floor(4.9)); // Means ---> 4 lower value

// MAX AND MIN VALUE
console.log(Math.min(4, 3, 6, 8)); //Minimum value
console.log(Math.max(4, 3, 6 , 8)); // Maximum value

// random function every time gives value between 0-1.
console.log(Math.random());
console.log(Math.random()*10+1); // now value will be grater than always 0.
console.log(Math.floor(Math.random()*10+1));


const min = 10;
const max = 20;
console.log(Math.floor(Math.random() * (max-min + 1))+ min); 