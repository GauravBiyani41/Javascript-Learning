function greet()
{
    console.log("Good Morning ");

}

function execute(callback)
{
    callback();
}

execute(greet);