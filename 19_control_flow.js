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
