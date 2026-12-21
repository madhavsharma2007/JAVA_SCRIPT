// we can use this for refering current context

const User = {
    userName : "hitesh",
    price : 999,
    welcomeMessage: function() {
        console.log(`${this.userName} Welcome to website`);
        console.log(this); 
    }
}
User.welcomeMessage();
User.userName = "Madhav Sharma";
User.welcomeMessage();


// we cannot use this  in  the functions;
// function chai() {
//     let userData = "khushi";
//     console.log(this.userData);
// }
// chai(); //undefined

// const chai = function() {
//     let username = "hitesh";
//     console.log(this.username);
// }
// chai(); // undefined

//ARROW FUNCTION
const chai = () => {
    let username = "madhav";
    console.log(this);
}
chai(); // result {}

// pure arrow function
const addtwo = (num1, num2) => {
    return num1 + num2
}
console.log(addtwo(3,7));

// implicit return (in this you have to not to use return)
const addthree = (num1, num2, num3) => (num1 + num2 + num3);
console.log(addthree(3,4,5));

//to return the object this must covered with ()


const myArray = [1,2,3,4,5,6];

