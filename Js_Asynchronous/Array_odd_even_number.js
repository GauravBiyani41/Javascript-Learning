function checkNumber(value)
{
    return new Promise((resolve,reject) =>
    {
        if(value%2==0)
        {
            resolve(`value ${value} is even number`);
        }
        else
        {
         reject(new Error(`value ${value} is odd number`));
        }
    })
}

let array=[10,20,30,11,12,15,17,40];

for(let n=0;n<array.length;n++)
{
    checkNumber(array[n])
    .then((result)=>console.log(result))
    .catch((error) => console.log(error.message))
}