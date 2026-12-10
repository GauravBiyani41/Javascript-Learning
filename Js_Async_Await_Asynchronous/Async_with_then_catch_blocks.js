async function display()
{
    return 100;
}

display().then((result) => console.log(result));

//aysnc without having return statement

async function view()
{
    console.log("Hello world");
}

const result = view();
console.log(result);
console.log(typeof view())
console.log(typeof result);

//When error is been thrown in the async function 

async function thrownerror()
{
    throw new Error("Operation failed");
}

thrownerror()
.then((result)=> console.log(result))
.catch((error) => console.log(error.message));