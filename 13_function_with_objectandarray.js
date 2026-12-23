// these are all about the functions

//SHOPING CART SITUATION IN THE SHOPPING MALL
// we will use rest operator "...". we can pass the multiple value

function calculatePrice(val1,val2,...num1) {
    return num1
};
console.log(calculatePrice(200,400,500));// val1 = 200, val2 = 400

// object in the function relation
const User = {
    userName : "Madhav Sharma",
    price : 189,
}

function handleObject(anyobject) {
    console.log(`username is ${anyobject.userName} ans price is ${anyobject.price}`)
};

handleObject(User);

//array in the function relation
const myNewArray = [200, 400, 100, 600];
function returnsecondvalue(array){
    return (array[2]) 
};
console.log(returnsecondvalue(myNewArray));