"use strict"
// // //"In JavaScript, this is a keyword that refers to the object that is calling 
// // the function. Its value is not decided by where the function is written, but by 
// // how it is called.

// //The this keyword in JavaScript refers to a value associated with the current 
// execution context. In regular functions, its value depends on how the function
//  is invoked.
// For example, when we call a regular method using an object, this generally refers to
//  that object. In a constructor invoked using the new keyword, it refers to the newly
//  created instance.
// However, arrow functions do not have their own this binding. They inherit it from 
// their surrounding lexical context.

// // In an object method, this refers to that object, the one before the dot.
// // In a normal function call, this refers to the global object (window in the browser),
// //  or undefined in strict mode.
// // In a constructor or class, this refers to the new object being created.
// // Arrow functions don't have their own this. They take it from the surrounding scope."


const employee1 = {
    name:"Gaurav",
    display: displayName
}

const employee2 = {
    name:"Rahul",
    display: displayName
};
function displayName()
{
    console.log("Name of the employee is ",this.name);
}
employee1.display();
employee2.display();

//useful for accessing the object properties 

const productDetails = 
{
    name:"Spectacle",
    price:1500,
    quantity:3,

    calculateTotalPrice()
    {
        return this.price*this.quantity;
    }
};

console.log("display and calculate the details ",productDetails.calculateTotalPrice());


//Accessing another method using this

const operation = 
{
    addition(a,b)
    {
        return a+b;
    },

    displayResult(a,b)
    {
     const result = this.addition(a,b);
     return result;
    }

}

console.log("addition of the 2 numbers is ",operation.addition(10,20));

//Updating object properties using this

const employeeDetails = 
{
    name:"Gaurav",
    experience:5,
    isActive:true,

    updateexperience()
    {
        return this.experience++;
    }
}

console.log("experience of the user is ",employeeDetails.experience);
employeeDetails.updateexperience();
console.log("experience of the user is ",employeeDetails.experience);
employeeDetails.updateexperience();
console.log("experience of the user is ",employeeDetails.experience);

// //Non-strict mode
// In a standalone regular function call in non-strict mode, this refers to the global object.
// - In Node.js, the global object is accessible using global or globalThis.
// - In a normal browser window, it is accessible using window or globalThis.

function display()
{
    console.log(this);
}

display();

function display1()
{
    console.log(this===global);
}
display1();

//in non strict mode it return the global object 

//in strict mode it return undefined 

"use strict";

function display() {
    console.log(this);
}

const employee = {
    name: "Gaurav",
    show: display
};

display();//undefined

employee.show();//{ name: 'Gaurav', show: [Function: display] }

// this in arrow function

const employees =
{
    name : "Gaurav",

    display : () =>
    {
        console.log("employee name is ",this.name);//arrow function does not have their 
        //own this keyword
    }

}

employees.display();

const result = employees.display;
console.log(result);


//lost reference 
"use strict";

const employee10 = {
    name: "Gaurav",

    display() {
        console.log(this.name);
    }
};

employee10.display();//Gaurav as o/p
//const show = employee10.display;//type error

//how();

const show1= employee10.display.bind(employee10);
show1();