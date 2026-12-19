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