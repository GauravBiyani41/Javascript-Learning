// //Objects Methods
// //What is an Object Method?
// When a function is stored as a property of an object, it is commonly 
// called an object method.

const employee = 
{
    name:"Gaurav",
    age:28,
    isActive:true,
    greet : function()
    {
        console.log("Good Morning");
    }

}  
employee.greet();
//console.log(employee.greet);//undefined [Function: greet]
employee["greet"]();
//Ways of defining the object methods
//1st way is function expression 
const calculation = 
{
    addition : function(a,b)
    {
        console.log("addition of the 2 numbers is ",a+b);
    }

};

calculation.addition(10,20);

const calculation1 = 
{
    addition1 : function(a,b)
    {
        return a+b;
    }

};

console.log('addition of the 2 numbers 10,20 is ',calculation1.addition1(10,20));

//2nd way is arrow function 
const operation = 
{
addition : (a,b) => a+b,
subtraction :(a,b) => a-b,
multiplication :(a,b) => a*b,
division :(a,b) => a/b
};

console.log("addition of 2 numbers that is 10, 50 is ",operation.addition(10,50));
console.log("subtraction of 2 numbers that is 10, 50 is ",operation.subtraction(50,10));
console.log("multiplication of 2 numbers that is 10, 50 is ",operation.multiplication(10,50));
console.log("division of 2 numbers that is 50,10 is ",operation.division(50,10));

console.log("multiplication of 2 numbers that is 10, 50 is ",operation["multiplication"](10,50));

//3rd way is shorthand syntax method 

const operation1=
{
    addition(a,b)
    {
        return a+b;
    },

    subtraction(a,b)
    {
        return a-b;
    },

    multiplication(a,b)
    {
        return a*b;
    }
}

console.log("addition of 2 numbers is ",operation1.addition(10,20));