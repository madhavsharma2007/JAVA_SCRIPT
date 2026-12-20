// sington if made up from constructor.
//object.create


//object literals
const mysym = Symbol("Key1"); //[]

const JsUser = {
    name : "Madhav sharma",
    "fullname" : "madhav sharma moudgil", //we cannot access this with dot case
    age : 18,
    [mysym] : "mykey1", //[]to refer the symbol we use our sqaure brackets
    location : "Himachal Pradesh",
    email : "hitesh@gmail.com",
    isLoggedIn : false,
    lastLoginedDay : ["Monday", "Saturday"]
}

// ways through which we can access the value throuh the key and they give out the value
console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser[mysym]);
console.log(JsUser["fullname"])

//changing values
JsUser.email = "madhavsharma28812@gmail.com";
console.log(JsUser.email);

// (Object.freeze(object name)) to lock the changes which will reduce the changes in you cannot change anythings
const idObj = {
    id1 : "madhavsharma22una@gmail.com",
}
Object.freeze(idObj);
idObj.id1 = "akshitsharda2314@gmail.com";
console.log(idObj.id1);

//function type in the objects
JsUser.greeting = function(){
    console.log(`hello js user ,${this.name}`)
};
console.log(JsUser.greeting());

// 2ND PART OF OBJECT 
const tinderUser = new Object() //singlton object
// const tinderUser = {}

tinderUser.id ="123abc";
tinderUser.name= "sammy";
tinderUser.isLoggedIn= false;
console.log(tinderUser);

// OBJECT INSIDE OBJECT
const regularUser = {
    email: "some@gmail.com",
    fullName : {
        userfullName: {
            firstName: "hitesh",
            lastName: "choudhary",
        }
    }
}
console.log(regularUser.fullName.userfullName);
// optinal chaining for you "?"

//merging of objects {not good practice}
const obj1 = {1: "a",2: "b"};
const obj2 = {3: "a",4: "b"};
const obj3 = {obj1, obj2};
console.log(obj3)

// object.assign function open up the all the two array into 
const obj4 = {1: "a",2: "b"};
const obj5 = {3: "a",4: "b"};
// const obj6 = Object.assign({}, obj1, obj2);
// console.log(obj6);

//spraed way to may two object inside the single object
const obj7 = {...obj4,...obj5};
console.log(obj7);

// way used from the database
const users = [
    {
        id: 1,
        name : madhav,
    },
    {
        id: 2,
        name : akshit,
    },
    {
        id: 3,
        name : vikrant,
    }
]

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(object.entries(tinderUser));
console.log(tinderUser.hasOwnProperty('isLoggedIn'));

