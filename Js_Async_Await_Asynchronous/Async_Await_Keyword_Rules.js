//Await
//meaning 
//The await keyword is used to wait for the outcome of a Promise inside an async 
// function.

//When a Promise fulfills, await provides its fulfilled value. When a Promise rejects, 
// await throws its rejection reason.

//Syntax : const result = await promise;
//Example 1 — Basic await implementation

const promise = new Promise((resolve,reject) =>
{
    resolve("Operation successful");
});

async function getPromise()
{
    const result = await promise;
   console.log(result);
};

getPromise();

//Previously, we used .then() to retrieve the Promise result. Now we can directly 
// retrieve it using await.

function getData()
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            resolve("Data fetched successfully")
        },2000);
    })
}

async function execute()
{
    console.log("Execution started");
    const result = await getData();
    console.log(result);
    console.log("Execution completed")
}

execute();

//Example 3 :Does await block the entire JavaScript execution?
//No. This is a very important interview question.

//The await keyword pauses the execution of its surrounding async function,
//  not the entire JavaScript thread.

console.log("A");

function getDatanew()
{
    return new Promise(resolve=>
    {
        setTimeout(()=>
        {
            resolve("B")
        },1000);
    });
};

async function executenew()
{
    console.log("C");
    const result = await getDatanew();
    console.log(result);
    console.log("D");

}
executenew();
console.log("E");

//Rules of the await keyword

//Rule 1: We cannot use await inside an ordinary non-async function.
// If we use async inside normal function it throws an syntax error
//Rule 2 : An async function does not necessarily require an await statement.
//Rule 3 : we await a normal value as well
// for ex: 
async function display()
{
    const result = await 100;
    console.log(result);
}
display();
//Rule 4 : we use async with Arrow Functions 
const display = async () => {

    const result = await Promise.resolve(100);

    console.log(result);
};

display();
//Rule 5 :==> we can use async with object methods
const employee = {

    async getName() {

        return "Gaurav";

    }
};
employee.getName()
    .then(result => console.log(result)); 


