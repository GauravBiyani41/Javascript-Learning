hoistingExample();

function  hoistingExample()
{
    console.log("this is an hoisting example to test the function ");
}

console.log(add(2,3));

function add(a,b)
{
    return a+b;
}

console.log(addThreeNumbers(10,20,30));

var addThreeNumbers = function(a,b,c)
{
    return a+b+c;
};