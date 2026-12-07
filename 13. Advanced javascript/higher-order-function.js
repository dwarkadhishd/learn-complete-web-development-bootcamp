// Core Rule: Functions in JS are treated like values—you can pass a function as an argument into another function.
// Terms:     - Higher-Order Function: A function that accepts another function as an input (e.g., calculator).
//            - Callback Function: The function passed in to be called later (e.g., add, multiply).
// Syntax:    function outerFn(a, b, callbackFn) { 
//                      return callbackFn(a, b); 
//                  }
// Gotcha:    Pass ONLY the function name (e.g., add), NOT add(). Adding () executes it immediately instead of passing the function itself.

function add(num1, num2) {
return num1 + num2;
}
 
function subtract(num1, num2) {
return num1 - num2;
}
 
function multiply(num1, num2) {
return num1 * num2;
}
 
function divide(num1, num2) {
return num1 / num2;
}
 
function calculator(num1, num2, operator) {
return operator(num1, num2);
}
