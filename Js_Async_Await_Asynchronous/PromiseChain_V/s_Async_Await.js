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