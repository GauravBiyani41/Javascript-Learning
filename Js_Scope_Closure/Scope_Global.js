// //Scope determines where a variable or function can be accessed within a program.

// //In simple words, when we declare a variable, its scope decides which parts of our 
// // program are allowed to access that variable.

// //three main types of scope.
// //Global scope
// //Function scope
// //block scope

// Scope	                Meaning
// Global Scope ----->      Accessible throughout the relevant global environment
// Function Scope---->	    Accessible within the function in which it is declared
// Block Scope	--->       Accessible within the enclosing block in which it is declared


//Global scope
//A variable declared in the global scope can be accessed by code within that scope 
//and its nested functions and blocks.
//A global variable can be accessed from anywhere in the program: in the global 
// code itself, inside any function, and inside any block


const browser = "Chrome";//globally declared

function executeTest() {
    console.log(browser);
}

executeTest();

console.log(browser);
//The browser variable is declared outside the function. Therefore, the function
// can access it, and it can also be accessed outside the function.

let environment = "QA";

function loginTest() {
    console.log(environment);
}

function paymentTest() {
    console.log(environment);
}

loginTest();
paymentTest();

//Updating the global variables 

let a=20;

function update()
{
    a=30;
}

update();

console.log("updated the value ",a);


