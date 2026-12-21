// let a = 10;
// const b = 20;
// var c = 30;

// global scope value can be used in block we cannot go with block scope value.
// {} curls braces are know as scope [in function and if/else staement]
// in inside braces block scope and out side is global scope.
if (true) {
    let a = 10;
    const b = 20;
    var c = 30;
}

console.log(a);
console.log(b);
console.log(c);