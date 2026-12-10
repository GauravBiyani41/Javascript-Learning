//Promise.resolve()
//These provide convenient ways to create Promises without explicitly writing the
// Promise constructor.

Promise.resolve("successfull")
.then((result)=>console.log(result));

//Promise.reject()

Promise.reject(new Error("API failure"))
.catch((error) => console.log(error.message));

//Promise.all()
//when we want all the asynchronous operations should be completed successfully before 
//moving further

const promise1 = Promise.resolve("Promise1 completed successfully");
const promise2 = Promise.resolve("Promise2 completed successfully");
const promise3 = Promise.resolve("Promise3 completed successfully");

Promise.all([promise1,promise2,promise3])
.then((result)=>
{
    console.log(result)
})
.catch((error)=>
{
    console.log(error.message);
})

//for promise.all() , if any of the promise fails 
//then If any Promise rejects, the Promise returned by Promise.all() rejects.

//Important: The other asynchronous operations are not automatically cancelled
// when one Promise fails.

const promise4 = Promise.resolve("Login successful");

const promise5 = Promise.reject(new Error("Product API failed"));

const promise6 = Promise.resolve("Cart loaded");

Promise.all([promise4, promise5, promise6])
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error.message);
    });

//Promises completing at different times

const promise7 = new Promise((resolve)=>
    {setTimeout(()=>resolve("A"),3000)})
 const promise8 = new Promise((resolve)=>
    {setTimeout(()=>resolve("B"),1000)})
 const promise9 = new Promise((resolve)=>
    {setTimeout(()=>resolve("C"),2000)})
 
 Promise.all([promise7,promise8,promise9])
 .then((result)=>
{
    console.log(result);
})

//Promise.allSettled() waits for every supplied Promise to either fulfill or reject.

//Unlike Promise.all(), a rejection of an individual Promise does not cause the 
// combined Promise to reject.

const promise11 = Promise.resolve("Login successful");

const promise21 = Promise.reject("Product API failed");

const promise31 = Promise.resolve("Cart loaded");

Promise.allSettled([promise11, promise21, promise31])
    .then(results => {
        console.log(results);
    });

//promise.race()
//Promise.race() settles according to whichever supplied Promise settles first, 
// irrespective of whether that Promise is fulfilled or rejected.
const promise111 = new Promise(resolve => {
    setTimeout(() => resolve("First"), 3000);
});

const promise211 = new Promise(resolve => {
    setTimeout(() => resolve("Second"), 1000);
});

Promise.race([promise111, promise211])
    .then(result => console.log(result));

//Promise.any()
//Promise.any() fulfills with the first successfully fulfilled Promise.

//It ignores individual rejections as long as another Promise eventually fulfills.

const promise14 = new Promise((reject, resolve) => {
    setTimeout(() => reject("First failed"), 1000);
});

const promise15 = new Promise(resolve => {
    setTimeout(() => resolve("Second successful"), 2000);
});

const promise16 = new Promise(resolve => {
    setTimeout(() => resolve("Third successful"), 3000);
});

Promise.any([promise14, promise15, promise16])
    .then(result => console.log(result))
    .catch(error => console.log(error.name));