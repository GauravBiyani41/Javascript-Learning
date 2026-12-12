//IIFE
//Meaning
//IIFE stands for Immediately Invoked Function Expression. 
// It is a function expression that executes immediately after 
// its definition without requiring a separate function call.

//It is commonly used to create an isolated scope, 
// avoid global variable pollution and execute initialization 
// logic.
//Normal function as below
function display() {
    console.log("Hello Gaurav");
}

//display();

//IIFE

(function()
{
    console.log("Hello world")
})();

//can be done as named function 
(function display()
{
    console.log("I am in IIFE scope")
})();

//through the arrow function 

(()=>
{
    console.log("I am in IIFE arrow function ");
})();

//can be passed parameter
((a,b)=>
{
    console.log("I am in IIFE function and addition is",a+b);
})(10,20);

//It can return the value as well 

let store = ((a,b)=>
{
    return a+b;
})(10,20);
console.log(store);

//Why Do We Use IIFE?
//The main purpose of an IIFE is to execute functionality
//immediately while maintaining a separate function scope.

(function() {
    let username = "Gaurav";

    console.log(username);
})();

console.log(username);
//Why does this happen?
//The username variable is declared inside the IIFE. 
// Therefore, it belongs to the function's local scope and 
// cannot be accessed outside the function.

//This also works with var because IIFE creates a function
//scope.

//Advantages of IIFE
// Advantage	                       Explanation
// Immediate execution	            Executes without a separate function call
// Private scope	                 Keeps internal variables inaccessible directly from outside
// Avoids global scope pollution	Reduces unnecessary global variables
// Avoids naming conflicts	        Different IIFEs can contain variables with the same name
// Initialization	               Useful for executing initial configuration logic
// Encapsulation	                Helps hide internal implementation details