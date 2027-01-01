//1 method TO GET AND GET WE ARE USING THE --> GETTER AND SETTER IN THIS
//THIS IS NEW SYNATEAX AND NEW METHOD FOR THIS;
// class User {
//     constructor(email, password){
//         this.email = email;
//         this.password = password
//     }
//     get email(){
//         return this._email.toUpperCase()
//     }//     set email(value){
//         this._email = value.toUpperCase();
//     }
//     get password(){
//         return `${this._password}hitesh`
//     }
//     set password(value){
//         this._password = value.toUpperCase()
//     }
// }
// const hitesh = new User("hitesh.ai@", "12346madhav");
// console.log(hitesh.password);
// console.log(hitesh.email);

//2method through properties we are using getter and setter in lod time this is basically taken as old syntax;
// function User1(email, password){
//     this._email = email;
//     this._password = password;

//     Object.definedProperty(this, 'email' , {
//         get: function(){
//             return this._email.toUpperCase()
//         },
//         set: function(value){
//             this.email = value
//         }

//     })
// }
// const chai = new User1("chai@chai.com", "chai")
// console.log(chai.email);

//3method by using object
const user = {
    _email : 'h@hc.com',
    _password: "abc",

    get email(){
        return this._email.toUpperCase()
    },
    set email(value){
        this._email = value
    }
}