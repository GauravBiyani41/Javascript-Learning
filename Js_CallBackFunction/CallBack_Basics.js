//callback meaning 
//A Callback Function is a function passed as an argument to another function,
//which can then execute it when required.

function greet()
{
    console.log("Good morning");
}

function execute(callback)
{
    console.log("start execution");

    callback();

    console.log("end execution");
}

execute(greet);
//here
// greet is callback function 
// execute is the higher order function
// callback is just parameter which is taking as reference of the function
//callback() executes the received function.


//if instead of greet if we are passing greet() function with bracket then it will 
// result
//into an TypeError function is calling undefined that working on the incompatible 
//way

//Why does the error occur?
//When we write execute(greet()), JavaScript first executes greet(). 
//Since greet() does not return anything explicitly, its returned value is undefined.

function greet()
{
    console.log("Good morning");
}

function execute(callback)
{
    console.log("Start execution");

    callback();

    console.log("End of an execution");
}

execute(greet());//TypeError: callback is not a function

//callback function with parameters

function addition(a,b)
{
    return a+b;
}

function subtraction(a,b)
{
    return a-b;
}

function multiplication(a,b)
{
    return a*b;
}

function division(a,b)
{
    return a/b;
}

function operation(a,b,callback)
{
    return callback(a,b);
}

console.log(operation(10,5,addition));
console.log(operation(10,5,subtraction));
console.log(operation(10,5,multiplication));
console.log(operation(10,5,division));


//different ways to implement the callback function 
//using named function , using anonymous function , using arrow function 
//1. using named function

function greet()
{
    console.log("Hello good morning");
}

function execute(parameter)
{
    console.log("Start execution");
    parameter();  
    console.log("stop execution");
}

execute(greet);

//2 using anonymous function 

function execute(callback)
{
    console.log("started execution ");
    callback();
}

execute(function()
{
    console.log("start callback");
});


//3. using an arrow function implementing the callback 

function execution(callback)
{
    console.log("execute the higher order function ");

    callback();

    console.log("stop execution now")
}

execution(()=>
{
    console.log("execute callback function");
});

//which approach should be used when 
// Named Function	When the callback needs to be reused
// Anonymous Function	When the function is required for a specific operation
// Arrow Function	When you need concise callback syntax

//Callback Function vs Higher-Order Function
//A Higher-Order Function is a function that accepts another function as an argument,
// returns a function, or both.

//higher order function are like map , filter , reduce, forEach , some , every 

const numbers= [10,20,30,40,50];
const result5 = numbers.map((n) => n*2);
console.log("result is" , result5,"original array is",numbers);
//or like 
function double(numbers)
{
    return numbers*2;
}

const result2 = numbers.map(double);
console.log(result2);

//Not all Callback Functions are asynchronous.

//ASynchronous callback 
//A synchronous callback executes during the execution of the function that
//  invokes it.

console.log("start execution")

function execute(callback)
{
    console.log("in execution flow");
    callback();
}

execute(()=>
{
    console.log("executing the callback function ");
})

console.log("end of the programme");

//asynchronous callback
//Asynchronous Callback Function
//An asynchronous callback is scheduled to execute later.
//The callback executes after approximately two seconds or later. 
// JavaScript does not block the remaining synchronous statements while waiting for 
// the timer.
console.log("start execution");
setTimeout(()=>
  {
    console.log("execute it in the callbackflow after 2 seconds")
  },2000);//2000ms it is time conifgured that is of 2 seconds and it will execute after
  // 2 second till that other statemements will be executed 

console.log("end of the execution ");

// Synchronous Callbacks	                    Asynchronous Callbacks
// Execute during the current operation	         Execute later
// Execution waits for the callback to finish	 Subsequent synchronous statements can continue
// Examples: map(), filter(), forEach()	           Examples: timer callbacks and asynchronous event handlers


//What is Callback Hell?
//Callback Hell occurs when multiple dependent callbacks are deeply nested inside
//one another, making the code difficult to read, maintain and debug.

loginUser(function() {

    searchProduct(function() {

        addToCart(function() {

            completePayment(function() {

                console.log("Order placed successfully");

            });

        });

    });

});

// //Disadvantages of Callback Hell
// - Poor code readability.
// - Difficult error handling.
// - Difficult debugging.
// - Increased maintenance complexity.

//closure example

function outer()
{
    let a=20;

    function inner()
    {
        console.log("value of a is ",a);
    }

    return inner;
}

const result = outer();
console.log(result());