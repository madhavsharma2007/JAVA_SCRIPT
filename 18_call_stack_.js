// video too much for the interview and you can crack more than half of your interview part
// EXECUTION OF THE CALL STACK AND EXECUTION CONTEXT.
//1.GLOBAL EXECUTION CONTEXT --> this
//2. FUNCTION EXECUTION CONTEXT
//3. EVAL EXECUTION CONTEXT
// [{}] ---> Memory creation phase (Creation phase) collect the value of all the variables, then exection phase comes init.

//example 1                     // memory phase           // execution phase
let val1 = 10;                  //val1 --> undeifned      //val1 --> 10
let val2 = 5;                   //val2 --> undefined      //val2 --> 5
function addnum(num1, num2){    // add num --> defination  // addNum --> new variable enviroment + execution thread < -- once it done it will get deleted.
    let total = num1 + num2
    return total
}
let result1 = addnum(val1, val2); //result1 --> undefined // return in global excutional context
let result2 = addnum(10, 2);      //resutl2 --> undefined // return in the global exectutional context
console.log(result2);
//JAVASCRIPT EXECUTION CONTEXT:


//CALLSTACK --> if we call soome many function inside function:
/* like we can take example
function one(){ --> last out of the stack due to global point   
function two(){  --> second out of stack
function three(){ --> first out of stack
}}}
*/