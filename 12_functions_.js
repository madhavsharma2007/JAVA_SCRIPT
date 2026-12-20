function SayMYName() {
    console.log("H");
    console.log("i");
    console.log("t");
    console.log("e");
    console.log("s");
    console.log("H");
}
SayMYName();

// second question
// in function defination are called parameters and aruguemnts which are called through the functions.
// function AddTwoNums(number1, number2) {
//     console.log(number1 + number2);
// }
// AddTwoNums(3,7);


// return method [but after return you cannot do any task after that implementation is done];

function AddTwoNums(number1, number2) {
    result = (number1 + number2);
    return result
}
const result1 = AddTwoNums(3,9);
console.log(result1);

//
function LoginUserMessage(name) {
    return `Just Logged In ${name}`;
}
// when you has noting in the arguments at the place of khushi that will show you undefined [console.log(LoginUserMessage("Khushi"));]
console.log(LoginUserMessage("Khushi"));

//Safety cases
function LoginUserMessage(username) {
    if(username == undefined){
        console.log("Please enter a username");
        return
    }
    return `${username} just logged in`
}
console.log(LoginUserMessage());