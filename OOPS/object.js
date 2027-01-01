function multiplyByFive(num) {
    this.num = num
    return num * 5 ;
}
console.log(multiplyByFive(6));

multiplyByFive.power = 2
console.log(multiplyByFive.power);
console.log(multiplyByFive.prototype);

// question
// jisa kaa means this ka 
function CreateUser(userName, score){
    this.userName = userName
    this.score = score
}

CreateUser.prototype.increment = function(){
    this.score++
}
CreateUser.prototype.printMe = function(){
    console.log(`your score is ${this.score}`)
};
const chai = new CreateUser("chai", 25);
const tea = new CreateUser("tea", 250
)
chai.printMe();


/*
1.a new object is created . the new keyword initiates the creation of a new javascript object.

2.a prototype is linked; a newely created objects get linked to the prototype property of the constructoer function, this means that it has access to propertiesand methods defined on the construuctor's prototype. javascript give constructor function through they "new" key word.

3.the constructor is called ; the constructor function is called with the specified arguments and this is bound to the newly crfeated objected . if no explicit return value is specified from the constructor , javascript assume this, the newly creted object, to be the intended return value.

4.the new object is returned; after the constructor function has been called, if it does'nt return a non-primitive value
(object, array, function, etc.), the newly created objects is returned.
 */