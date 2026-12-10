
//Is Promise Synchronous or Asynchronous ?
//The executor function passed to new Promise() executes synchronously and immediately.

//The callbacks registered using .then(), .catch() and .finally() execute 
// asynchronously as Promise jobs (microtasks).

console.log("A");

const promise = new Promise((resolve, reject) => {

    console.log("B");

    resolve("C");

    console.log("D");

});

promise.then(result => {
    console.log(result);
});

console.log("E");


//Can promise resolve or reject multiple times 
// No , The first resolution takes effect. Subsequent calls to resolve or reject
//  have no effect on that Promise.

//Does resolve() stop function execution?
//No.
let promise2  = new Promise((resolve,reject)=>
{
    resolve("first result ");
    console.log("1st result of the promise");

    resolve("second result");
    console.log("2nd result of the 2nd promise");

    reject(new Error("operation failed error"));
});

promise2
.then((result) =>
{
console.log(result)
})
.catch((error) =>
{
console.log(error.message);
})
.finally(()=>
{
    console.log("finally block executed successfully");
})

console.log("end of the programme of promise");