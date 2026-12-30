//GOAL -- > 

// let myName = "hitesh    ";
// let namechannnel = "  chaiAURCODE ";

// console.log(myName.truelength);

let myHeros = ["thor", "spiderman", "sidhumoosewala"];
let heroPowers = {
    thor : "Hammer",
    spiderman : "sling",
    sidhumoosewala : "singing",

    getspiderPower: function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}
//here you have created a new property
Object.prototype.hitesh = function(){
    console.log('hitesh is present in all objects');
}

Array.prototype.heyhitesh = function(){
    console.log(`hitesh saayas hello`);
}

myHeros.hitesh();
myHeros.heyhitesh();
// heroPowers.heyhitesh();



//INHERITANCE
const user = {
    name : "chai",
    email : "chai@codegmail.com"
}

const teacher = {
    makevideo : true
}

const teachingSupport = {
    isAvaliavble : false
}

const TASSupport = {
    makeAssigenemnent : "js assigenement",
    fullTime : true,
    __proto__: teachingSupport

}

teacher.__proto__ = user

//new syntax
Object.setPrototypeOf(teachingSupport, teacher);

let anotherName = "CHAIAURCODE  ";
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`TRUE LENGTH IS : ${this.trim().length}`);
}

anotherName.trueLength();