function add(a,b)//parameters in the function
{
    console.log("Before return statement");
    console.log("Value of a ",a);
    console.log("value of the b ",b);
    return a+b;
    console.log("After return statement");
}

let result=add(10);//Argument pass through the function

console.log("display result ",result);

function multiply(a,b)
{
    console.log("Mulitply the two values ",a*b);
}

let resultnew =multiply(10,20);

console.log(resultnew);
console.log("===============================================")
function subtract(a,b)
{
    return a-b;
}

let resulttwo=subtract(20,10);
console.log(resulttwo);

function test()
{
    console.log("100");
}

console.log(test());

console.log("==================================================");

function divided(a,b)
{
    return a/b;
}

console.log(divided(10,2));