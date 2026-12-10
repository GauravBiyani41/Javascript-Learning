function getData()
{
    return new Promise((resolve,reject)=>
    {
        reject(new Error("Operation data fetching failed due to API error"));
    })
}

async function execute()
{
    try
    {
        const result = await getData();
        //When getData() returns a rejected Promise, the await expression throws 
        // the rejection reason.

//The remaining statements inside try are skipped, and control moves to catch.
        console.log(result);

    }
catch(error){

    console.log("In catch block",error.message);

}
finally
{
console.log("Executing the clean up activity and closing activity");
}
}

execute();


//Example 2 handling both success and failure message

function checkNumber(value)
{
    return new Promise((resolve,reject)=>
    {
        if(value%2===0)
        {
            resolve("Even number");
        }
        else
        {
            reject(new Error("Odd number"));
        }
    })
}

async function execute(value)
{

    try{
        const result = await checkNumber(value);
        console.log(result);
    }

    catch(error)
    {
        console.log(error.message);
    }

    finally{
        console.log("executed and completed clean up activity");
    }

}
execute(11);