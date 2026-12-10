//Synchronous Programming
//meaning
//Synchronous JavaScript executes instructions sequentially, one after another.
// The next synchronous operation starts only after the current synchronous operation
// has completed.

function login() {
    console.log("Login completed");
}

function searchProduct() {
    console.log("Product search completed");
}

function addToCart() {
    console.log("Product added to cart");
}

login();
searchProduct();
addToCart();

// Asynschronous Javascript
// meaning
//Asynchronous JavaScript allows certain operations to be initiated without 
//blocking the execution of subsequent synchronous statements.
//When the asynchronous operation becomes ready, JavaScript processes its callback or
//continuation according to the runtime's scheduling mechanism.


//Is JavaScript single-threaded or multithreaded?
// Important interview question.

// JavaScript generally executes code on a single thread within an execution agent,
//  meaning that one JavaScript call stack executes one operation at a time.

// However, JavaScript runtimes such as browsers and Node.js provide additional
// capabilities for handling timers, network requests and other asynchronous 
// operations.

console.log("Task 1");

setTimeout(() => {
    console.log("Task 2");
}, 2000);

console.log("Task 3");

//syntax of setTimeout:==>
//setTimeout(callbackFunction, delay);

//multiple different timers 

console.log("Start");

setTimeout(() => {
    console.log("Task A");
}, 3000);

setTimeout(() => {
    console.log("Task B");
}, 1000);

console.log("End");

//setInterval:==>
    //setTimeout(), which schedules a callback once, setInterval() repeatedly 
    // schedules a callback at a specified interval until it is cancelled.
let count=0;
console.log("start timer");

const timer = setInterval(()=>
{
count++;
console.log(count);
if(count==5)
{
    clearInterval(timer);
    console.log("acheiverd interval")
}
},2000);

// Method	         Purpose
// setTimeout()	     Schedule a callback once
// setInterval()	 Schedule repeated callbacks
// clearTimeout()	 Cancel a pending timeout
// clearInterval()	 Cancel an interval

