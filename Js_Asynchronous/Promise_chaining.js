//promise chaining :==>
//What is Promise Chaining?
//Promise chaining is a technique used to execute multiple dependent asynchronous 
// operations sequentially by connecting multiple .then() methods.

//Each .then() returns a new Promise, allowing its result to be passed to the next
//  .then().
//Every call to .then() returns a new Promise, which allows another .then() to
//  be attached.
let promise = new Promise((resolve,reject) =>
{
    resolve(10);
})

promise.then((n)=>
{
    return n*2;
})
.then((n)=>
{
    return n+=5;
})
.then((n)=>
{
    console.log("number is ",n);
})

//Returning another promise 

function getNumber()
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            resolve(10);
        },1000

        );
    });
};

function doubleNumber(number)
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            resolve(number*2);
        });
    });
};
getNumber().then(
    number =>
    {
        return doubleNumber(number);
    }
).then((result)=>
{
    console.log("result is",result);
});