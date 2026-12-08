//Hoisting 
//defintion

// "Hoisting is JavaScript's behavior of registering variable and function 
// declarations at the top of their scope before the code runs. Only the declarations
//  are hoisted, never the values. var is hoisted and set to undefined. let and const
//  are hoisted but stay in the Temporal Dead Zone until their line runs. Function
//  declarations are hoisted completely, with their body."

// Step 1: The idea in simple words
// Before running your code, JavaScript does a quick preparation round:
//     1. Phase 1 (creation): it scans the scope and notes down all variable and 
// function names. 
//     2. Phase 2 (execution): it runs the code line by line and assigns the values. 
// That Phase 1 is what we call hoisting. Nothing physically moves to the top. 
// JavaScript simply learns the names first.
// Analogy: A teacher first writes all student names on the attendance sheet (marks 
// re empty). Then marks are filled in one by one.
//"let and const are hoisted, but they are not initialized. During the creation phase, 
// JavaScript registers their names at the top of the block, but keeps them locked in 
// the Temporal Dead Zone until the declaration line runs. If you access them before 
// that line, you get a ReferenceError. var is different: it is hoisted and immediately 
// initialized to undefined."

//simple concept definition
//hoisting is JavaScript's behaviour of making certain declarations available in their
//  respective scope before the actual execution of the code.

// In simple wording, before JavaScript starts executing statements,
//  it prepares the variable and function bindings for that scope.

// However, different declarations are treated differently.
// - var is initialized with undefined.
// - let and const are initially uninitialized.
// - Function declarations are initialized with their function definitions.
// - Function expressions and arrow functions depend on how their variables are
//  declared.
// Important: JavaScript does not physically move your code to the top of the file. 
// Hoisting describes the behaviour of declarations during execution setup.

//The Temporal Dead Zone is the period between entering a scope and initializing a 
// let, const or class binding. During this period, accessing that binding produces
//  a ReferenceError.

// //Are let and const hoisted or not?
// This is a frequently asked tricky interview question.

// Yes, both let and const are hoisted in the sense that their bindings are created before execution. However, they remain uninitialized until their declarations are executed.

// Do not simply answer that let and const are not hoisted.


var a = 10;

function display() {
    console.log(a);
    a = 20;
}

display();
console.log(a);


//hoisting with function :===>

greet();

function greet()
{
    console.log("Good morning ");
}

addition(10,20);

function addition(a,b)
{
    console.log("addition of two values is ",a+b);
}


//with function expression with var ==>typeerror

operation(10,20);//typerror as var is storign undefined and trying to access function

var operation = function(a,b)
{
console.log("addition is ",a+b);
}

//with let and const ==> throws the reference error

greet();//ReferenceError: Cannot access 'greet' before initialization

let greet = function()
{
    console.log("good morning");
}

greet() //ReferenceError: Cannot access 'greet' before initialization

const greet = function()
{
    console.log("Good morning");
}


//with arrow function 

console.log(addition(10,20));//with values it is saying type error 
                             //without the values and brackets returning undefined

var addition = (a,b) => a+b;


//with const as arrow function 

console.log(addition(10,20));//ReferenceError: Cannot access 'addition' before initialization

const addition =(a,b) => a+b;

//hoisting based on the scope

var a=100;

function display()
{
    console.log(a);
    var a=200;
    console.log(a)
}
display();
console.log(a);

//Whenever JavaScript finds a local binding for a variable, it uses that binding 
// instead of searching the outer scope.
//This is called Variable Shadowing.

//remove the local declaration 

var a = 100;

function display() {

    console.log(a);

    a = 200;

    console.log(a);
}

display();

console.log(a);

//Shadowing with let

let a = 100;

function display() {

    console.log(a);//reference error 

    let a = 200;
}

display();

//Hoisting with typeof
console.log(typeof employee);

//variable declared with var 

console.log(typeof employee);

var employee = "Gaurav";

//variable declared with let
console.log(typeof employee);

let employee = "Gaurav";


//tricky questions 
//1
console.log(a);

var a = 10;
let a = 20;//syntax error

//2

greet();

function greet() {
    console.log('First');
}

function greet() {
    console.log('Second');
}

//3

console.log(a);

var a = 10;

function a() {
    return 20;
}

console.log(a);

//4
var a = 10;

{
    var a = 20;
}

console.log(a);

//5
let a=20;
{
    let a=30;
}

console.log(a);

//6
var a = 10;

function display() {
    console.log(a);
    a = 20;
}

display();
console.log(a);

//
var a=10;
function b()
{
    console.log(a);
   var a=20;
    console.log(a);
}
b();
console.log(a);
//
var a=10;
{
   var a=20;
    console.log(a);
}

console.log(a);
//
let a=10;
{
   let a=20;
    console.log(a);
}

console.log(a);

//
console.log(typeof a);
var a = 1;
function a() {}


//
console.log(typeof a);
var a = 10;
function a() {}


//
console.log(typeof a);
function a() { return 20; }
var a;
