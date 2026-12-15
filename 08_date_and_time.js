//Date --> date are calculated in the case of storage we use in miliseconds.[date is a object]
let myDate = new Date();

console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());

//(year, month, date , hours, minutes, seconds);
let myCreatedDate = new Date(2023, 0, 23, 10, 3);
// console.log(myCreatedDate.toDateString());
console.log(myCreatedDate.toDateString());
console.log(myCreatedDate.toLocaleString()); // also gives times.


let myTimeStamp = Date.now();
console.log(myTimeStamp);

console.log(myCreatedDate.getTime());

// to convert into seconds rather than miliseconds
console.log(Math.floor(Date.now()/1000));


let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth()+ 1);
console.log(newDate.getDay());

newDate.toLocaleString('default',{
    weekday: "long",
})