const add = (...numbers) =>
{
    let sum =0;
    for(number of numbers)
    {
        sum+=number;
    }
    return sum;

};

console.log("Addition of the 2 numbers is ",add(10,20));
console.log("Addition of the 3 numbers is ",add(10,20,30));
console.log("Addition of the 4 numbers is ",add(10,40,50));

function addition(a,b=10)
{
    return a+b;
}

console.log("Addition of two numbers is ",addition(40,30,40));