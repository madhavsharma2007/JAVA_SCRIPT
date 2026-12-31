//ES6

// class User {
//   constructor(userName, email, password) {
//     this.userName = userName;
//     this.email = email;
//     this.password = password;
//   }

//   encryptedPassword() {
//     return `${this.password}abc`;
//   }
//   changeUseername(){
//     return `${this.userName.toUpperCase()}`
//   }
// }

// const chai = new User("chai", "chai@gmail.com", "123");
// console.log(chai.encryptedPassword()); // "123abc"
// console.log(chai.changeUseername());//CHAI

//BEHIND THE SCENE USE CASE
// function User(userName, email, password){
//     this.userName = userName;
//     this.email = email;
//     this.password = password;
// }

// User.prototype.encryptedPassword = function(){
//     return `${this.password}abc`
// }
// User.prototype.changeUseername = function(){
//     return `${this.userName.toUpperCase()}`
// }
// const tea = new User("tea", "tea@gmail.com", "321");
// console.log(tea.encryptedPassword());
// console.log(tea.changeUseername());


//ANOTHEREXAPMPLE
// class User {
//     constructor(username){
//         this.username = username
//     }
//     logme(){
//         console.log(`username is ${this.username}`);
//     }
// }
// class Teacher extends User{
//     constructor(username, email, password){
//         super(username)
//         this.email = email
//         this.password = password
//     }
//     addCourse(){
//         console.log(`A new course was Added by ${this.username}`)
//     }
// }

// const chai = new Teacher("chai", "chaiaurcode", "123");
// console.log(chai);

//
class User {
    constructor(username){
        this.username = username
    }
    logme(){
        console.log(`username: ${this.username}`);
    }
    createId(){
        return 'IndianArmy12211331'
    }
}
const hitesh = new User("hitesh");
console.log(hitesh.createId());