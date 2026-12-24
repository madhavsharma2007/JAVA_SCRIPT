//  IN THIS WE ARE GOING TO LEARN THE WHILE AND DO WHILE LOOP BUT SYNTAX IS ONLY DIFFERENT BETWEEN FOR LOOP AND THESE ARE THERE.
//SYNTAX
// while (condition){
//     // guive waht you have to execute in the loop inside scope
// }

//practice question 1
let index = 0;
while ( index <= 10) {
    console.log(`value of index is ${index}`);
    index++;
}

//practice question 2
let Myarray = ["superman", "batman", "ironman"];
let arr = 0;
while (arr < Myarray.length) {
    console.log(`value is ${Myarray[arr]}`);
    arr += 1;
}

//DO WHILE LOOP
//SYNTAX
score = 2;
do {
    console.log(`score is ${score}`);
    score++;
} while (score <= 10);
// in do while even you case is wrong but still you have to run loop once through th do while loop