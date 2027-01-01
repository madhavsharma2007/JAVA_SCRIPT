//PROMISE IS A 

//Promise 1
const PromiseOne = new Promise(function(resolve, reject){
    //DO AN ASYNC TASK
    // DB CALLS, CRYPOTOGRAPHY, NETWORK
    setTimeout(function(){
        console.log('async task is complete');
        resolve();
    }, 1000)
});

// .then ==> resolve and .catch ==> reject
PromiseOne.then(function(){
    console.log("Promise consumed")
})


// Promise 2
new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async Task 2");
        resolve();
    }, 1000)
}).then(function(){
    console.log("Async 2 resolved")
})

// Promise 3
const PromiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username:"chai",email:"chai@example.com"});
    },2000)
})

PromiseThree.then(function(user){
    console.log(user);
})

// Promise 4
const promisefour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true;
        if (!error){
            resolve({username: "hitesh", password : "12435689pp"})
        }else{
            reject('Error: something went wrong')
        }
    },2000)
});
const username = promisefour.then((user) => {
    console.log(user);
    return user.username
})
.then((username) => {
    console.log(username);
})
.catch((error) =>{
    console.log(error);
})
.finally(() => console.log("the Promise is either resolved or rejected"));

//Promise 5 
const promisefive = new Promise (function(resolve, reject){
    setTimeout(function(){
        let error = false;
        if (!error){
            resolve({username: "hitesh", password : "12435689pp"})
        }else{
            reject('Error: something  JS went wrong')
        }
    },2000)
})

async function consumePromisefive(){
    try {
        const response = await promisefive;
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromisefive();


//
async function getallUsers(){
    try{const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await response.json();
    console.log(data);
    } catch (error) {
        console.log("E:", error);
    }
}
getallUsers();

//same upper function in .then and.catch
fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))