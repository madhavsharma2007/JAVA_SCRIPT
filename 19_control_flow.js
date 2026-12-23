// it is not important that your every code should run or not run

//if
is_userLoggedIn = true;
if (is_userLoggedIn === true){
    console.log("Logged In Successfully ...")
}else {
    console.log("Not Logged In ...")
};

const temp = 41;
if (temp < 50){
    console.log("temprature less than 50")
}else{
    console.log("temp is greater than 50")
};

const score = 200;
if (score > 100){
    const power = "fly"
    console.log(`User's power is ${power}`)
};

// < , > , <= , >= , == , != , =={evaulate} , === {check value and data type both }

// PRACTICE QUESTION
const balance = 1000
// implicit block
if (balance > 500) console.log("test")

//nested conditions
if (balance < 500) {
    console.log("less than 500");
} else if (balance < 750) {
    console.log("less than 750");
} else if ( balance < 900) {
    console.log("less than 900");
} else{
    console.log("less than 1200");
}

// QUESTION PRACTICE
const userLogged = true;
const debitCard = true;
const loggedInGoogle = false;
const loogedfromeMail = true;
if (userLogged && debitCard){
    console.log(" allow to buy the course");
}
if (loggedInGoogle || loogedfromeMail){
    console.log("Allowed to login in the accont ")
}

//SWITCH METHOD THIS IS ALSO US EFOR MAKING THE CHOICE OR OPTION
// BASIC SYNTAX
// switch (key) {
//     case CaseValue:
//         break;
//     default:
//         break;
// }
const month = 3;
switch (month){
    case 1:
        console.log("jan");
        break;
    case 2:
        console.log("feb");
        break;
    case 3:
        console.log("mar");
        break;
    case 4:
        console.log("apr");
        break;
    default:
        console.log("default case match");
        break;
}

// question
const userEmail = "madhavsharma26612@gmail.com"; // if you leave this empty but empty array is allowed
if(userEmail){
    console.log("Got User Email");
}else {
    console.log("Don't have user email");
}
/* falsy values --> 
false, 0, -0, BigInt, "" , null , undefined , NaN*/

/* truthy values -->
true,  "0" , 'false' , " ", [], {} empty object, function() empty function
*/

// nullish Coalescing Operator (??): null defined
let val1;
val1 = 5 ?? 10
val1 = null ?? 10
val1 = undefined ?? 15
console.log(val1);

// terniary operator
// syntax of if else statement
// condition ? true : false

const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");