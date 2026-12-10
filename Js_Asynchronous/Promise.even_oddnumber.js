let promise = new Promise((resolve,reject)=>
{
   
        let value=11;
        if(value%2==0)
        {
            resolve(`value : ${value} is even numer`);
        }

        else
        {
         reject( new Error(`value : ${value} is odd number`));
        }
    }
)

promise.then((result) => console.log(result))
.catch((error) =>
console.log(error.message));