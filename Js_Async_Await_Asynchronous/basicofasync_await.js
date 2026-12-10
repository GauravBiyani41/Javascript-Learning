//with the promise chainning
function getNumber()
{
    return new Promise((resolve,reject) =>
    {
       setTimeout(()=>
    {
        resolve(100);
    },2000)
    });
};

/*getNumber().
then((number)=>
{
    return number+10;
})
.then((number)=>
{
    return number*5;
})
.then((number)=>
{
    return number=number*2;
})
.then ((result)=>
{
    console.log(result)
})
*/
//with aysnc and await function 

async function execute()
{
    let result = await getNumber();
    result = result +10;
    result = result *5;
    result = result*2;
    console.log(result);

}

execute();

// Main advantages
// - Improves code readability.
// - Simplifies dependent asynchronous operations.
// - Reduces extensive Promise chaining.
// - Allows familiar try-catch-finally Error Handling.
// - Makes automation scripts easier to debug and maintain.
// Async/Await does not replace Promises. It provides a cleaner syntax for 
// working with Promises.

//The async keyword is used to declare an asynchronous function.

//syntax aysnc function functioname ()
//{

//}

//The most important rule is that an async function always returns a Promise, 
//even if we return an ordinary value.

function a()
{
    return 100;
}

const result = a();
console.log(result);
console.log(typeof result);

async function b()
{
    return 100;
}

const asychresult = b();
console.log(asychresult);
console.log(typeof asychresult);

//Because adding async automatically wraps the returned value in a Promise when 
//that value is not already a Promise or thenable.

