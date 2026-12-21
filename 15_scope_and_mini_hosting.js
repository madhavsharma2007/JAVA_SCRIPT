// scope is the very inportant entity and scope never want to leak their information
// nested scope
// function one() {
//     const username = "hitesh"
//     function two() {
//         const website = "youtube"
//         console.log(username);
//     }
    // console.log(website);

//     two();
// }
// one();

// in nested functiomn child function can excess the parent vairable


// exaple in if and else type:
if (true) {
    const username = "hitesh";
    if(username === "hitesh"){
        const website = " youtube";
        console.log(username + website);
    }
    // console.log(website);
}
// console.log(username);


// ********************************IINTERESTING**********************************
// this is the concept of hoisting;

console.log(addone(5)); //  this also giving the value
function addone(value){
    return value + 1;
}
addone(5);


// in given below we cannot call function above the function as done in the above the question
const addTwo = function(num) {
    return num + 2;
}
addTwo(2);