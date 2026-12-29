const user = {
    userName : "madhav sharma",
    logincount : 8,
    signedIn: true,
    getUserDetails: function() {
        // console.log("   Got user details from the data base");
        // console.log(`username: ${this.userName}`);
        console.log(this);
    }
}

//this is having th whole value in the global contect if you want to find indside your function
console.log(user.userName);
console.log(user.getUserDetails());



//CONSTRUCTOR FUNCTION
// new is also a constructor function
//  example  == > const promiseOne = new Promise();

function user(username, logincount, islogedin){
    this.username = username;
    this.logincount = logincount;
    this.islogedin = islogedin;
    return this
}
const userOne = user("hitesh", 12, true);
// const userTwo = user("ChaiAurCode", 15, false);
console.log(userOne.constructor);
// console.log(userTwo.constructor);


// new kwy word create new object --> call a constructor function --> with .this key word inject the values -->