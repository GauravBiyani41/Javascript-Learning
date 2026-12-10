//When an exception is thrown inside the first .then() callback, the Promise returned 
// by that .then() becomes rejected.
//The subsequent fulfillment callback is skipped, and .catch() handles the rejection.
Promise.resolve(100)
.then((number) =>
{
    if(number!==200)
    {
        throw new Error("validation failed");
    }

    return number;
})
.then(result =>
{
    console.log(result);
})
.catch((error)=>
{
    console.log(error.message);
})
.finally(()=>
{
    console.log("exeuction completed finally");
})

//can execution continue even after the catch ?
//yes if the catch returns the value normally then it do continue and promise become
//fulfilled
//this is called recovery from the promise rejection 
Promise.reject(new Error("API failure"))
.catch((error)=>
{
    console.log(error.message);
    return "Log the failure"
})
.then((result) =>
{
    console.log(result);
})


