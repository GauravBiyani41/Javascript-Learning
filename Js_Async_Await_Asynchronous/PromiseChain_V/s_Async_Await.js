function getNumber()
{
    return new Promise((resolve, reject)=>
    {
        setTimeout(()=>
        {
            resolve(10);
        },1000);
    })
}

getNumber()
.then((number)=>{
return number+=15;})
.then ((number) =>
{
    return number*5;
})
.then((number)=>{
return number=number-10;})
.then((result) => console.log("result using promise chain ",result));

//using async and await chaining 

async function execute()
{
    let result = await getNumber();

    result +=15;
    result = result*5;
    result=result-10;
    console.log("result using asyn await is ",result);

}

execute();

// Promise chaining	                     Async/Await
// Uses .then()	                         Uses await
// Handles rejection using .catch()	     Handles rejection using try-catch
// Values are passed through callbacks	      Values can be assigned directly to variables
// Can involve extensive chaining	          Resembles synchronous code
// Suitable for asynchronous operations	  Particularly readable for dependent workflows
// Works with Promises	                      Also works with Promises

/*
Q1. What are Async and Await in JavaScript?
This should be your primary interview-ready answer:
Async and Await are JavaScript keywords used to work with Promises
in a more readable and structured manner.
The async keyword declares an asynchronous function, which always 
returns a Promise.
The await keyword pauses the execution of the surrounding async 
function until the Promise settles. If the Promise fulfills, await 
returns its fulfilled value. If it rejects, await throws the rejection
reason.
Async/Await helps us avoid extensive Promise chaining and allows us
to handle errors using try-catch.

From a Playwright automation perspective, we use Async/Await to ensure that dependent
 operations, such as page navigation, element interactions and assertions, execute 
 in the required sequence.

Q2. What is the difference between Promises and Async/Await?
Promises are objects that represent the eventual completion or failure 
of asynchronous operations.
Async/Await is a syntax built on top of Promises that makes 
asynchronous code easier to read, write and maintain.
Promises can be consumed using .then() and .catch(), whereas 
Async/Await allows us to retrieve results using await and handle 
errors using try-catch.

Q3. Does async always return a Promise?
Yes. Even if an async function returns a number, string or object, 
its caller receives a Promise.

async function display() {
    return 10;
}

console.log(display());
Typical Node.js output:
Promise { 10 }

Q4. Does await block JavaScript execution?
No. Await pauses only the execution of the surrounding async function 
or module until its continuation can resume.
Other JavaScript operations can continue executing.

Q5. Can we use multiple await statements inside one async function?
Yes.
async function execute() {

    const a = await Promise.resolve(10);

    const b = await Promise.resolve(20);

    console.log(a + b);
}

execute();
Output: 30

This approach is particularly useful when executing multiple 
dependent asynchronous operations.

Q6. How do you handle errors in Async/Await?
We generally use try-catch-finally.
async function execute() {

    try {

        const result = await Promise.reject(
            new Error("Failed")
        );

        console.log(result);

    }
    catch (error) {

        console.log(error.message);

    }
}
Output: Failed

Q7. How can we execute multiple independent asynchronous operations 
concurrently?
We can use Promise.all() along with await.
async function execute() {

    const results = await Promise.all([

        Promise.resolve(10),

        Promise.resolve(20),

        Promise.resolve(30)

    ]);

    console.log(results);
}

execute();
Output: [10, 20, 30]

*/