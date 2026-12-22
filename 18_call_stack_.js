// video too much for the interview and you can crack more than half of your interview part
// EXECUTION OF THE CALL STACK AND EXECUTION CONTEXT.
//1.GLOBAL EXECUTION CONTEXT --> this
//2. FUNCTION EXECUTION CONTEXT
//3. EVAL EXECUTION CONTEXT
// [{}] ---> Memory creation phase (Creation phase) collect the value of all the variables, then exection phase comes init.

//example 1
let val1 = 10;
let val2 = 5;
function addnum(num1, num2){
    let total = num1 + num2
    return total
}
let result1 = addnum(val1, val2);
let result2 = addnum(10, 2);
console.log(result2);
//JAVASCRIPT EXECUTION CONTEXT: