//Promise
//Meaning
//A Promise is an object that represents the eventual completion or failure of an
//asynchronous operation and its resulting value.

//Promise helps to overcomethe callback hell issue

//Three states of the promises
// State	         Meaning	                     Example
// Pending	       Operation has not yet settled	 Waiting for an API response
// Fulfilled	   Operation completed successfully	  API data received
// Rejected	        Operation failed	             Network request failed

// A Promise that is fulfilled or rejected is called a settled Promise.

//example of the successfull promise

const promise = new Promise((resolve,reject) =>
{
    isSuccessful = true;

    if(isSuccessful)
    {
        resolve("successful");
    }
    else
    {
        reject(new Error("Operation Failure"));
    }
});

console.log(promise);

//creation of an asynchronous promise
//Creating an asynchronous Promise
console.log("Promise start");
const promise1 = new Promise((resolve,reject) =>
  {
    setTimeout(()=>
      {
        resolve("Operation successful");
      },2000)
  });

console.log(promise1);
console.log("end of the promise");
//it will print promise pending 
//Because the timer has not yet completed when console.log(promise) executes.

// After approximately two seconds, the Promise becomes fulfilled with 
// "Operation successful".

// To retrieve that value when it becomes available, we use .then().