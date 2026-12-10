//then()
//The .then() method is used to execute a callback when a Promise is fulfilled and
// to access its fulfilled value.

let promise = new Promise((resolve,reject)=>
{
    resolve("operation successfull");
});

promise.then(result =>
{
    console.log(result);
}
);

//The .catch() method is used to handle Promise rejections.

let promise1 = new Promise((resolve,reject)=>
{

    reject(new Error("operation failed"));
});

promise1
  .then((result)=>
{
    console.log(result);
})
.catch((error) =>
{
    console.log(error.message);
})

//.finally() :===>
//The .finally() callback executes after a Promise settles, regardless of whether
//  it is fulfilled or rejected.

let promise2 = new Promise((resolve,reject) =>
{
    let isSuccessful = true;

    if(isSuccessful)
    {
        resolve("Operation successfull");
    }
    else
    {
        reject(new Error("Operation failed"));
    }

})

promise2
.then((result) =>
{
    console.log(result);
}
)
.catch((error)=>
{
    console.log(error.message);
})
.finally(() =>
{
console.log("promise resolved successfully");
})