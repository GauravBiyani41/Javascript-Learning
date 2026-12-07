//Accessing Object Properties
// There are two primary ways to access object properties:
// - Dot notation
// - Bracket notation

let employee =
{
    name:"Gaurav",
    department:"QA",
    age:29,
    experience:5,
    skills:["Java","Selenium","Javascript"],
    isActive:true,
};

console.log("object employee details ",employee);
console.log("Accessing name of the employee ina an object ",employee.name);
console.log("Accessing experience of the employee then ",employee['experience']);

//Important Interview Question

const employee1 = {
    name: "Gaurav",
    property: "Department",
    department: "QA"
};

const property = "department";
const field = "name";
console.log(employee1.field);
console.log(employee1["field"]);
console.log(employee1[field]);

console.log(employee1.property);
console.log(employee1[property]);
console.log(employee1["property"]);

//when we use bracket notation for accessing the properties of an object 
//Property name contains spaces
//Property name contains special characters
//Dynamic property names
//This is the most important difference between Dot and Bracket notation.

const employee2 = {
    "first name": "Gaurav",
    "last name": "Biyani",
    "total experience": 5
};

console.log(employee2["first name"]);
console.log(employee2["total experience"]);

//having special characters in the properties name 
const response = {
    "content-type": "application/json",
    "status-code": 200
};

console.log(response["content-type"]);
console.log(response["status-code"]);

// Dynamic property names
// This is the most important difference between Dot and Bracket notation.
const employee3 = {
    name: "Gaurav",
    experience: 5,
    department: "QA"
};

const property1 = "experience";

console.log(employee3.property1);
console.log(employee3[property1]);

const o = { age: 5 };
const k = "age";
console.log(o.k, o[k]);

//Other ways of accessing the object properties is 
//optional chaining ?.
//destructing 
//Destructuring

//Destructuring pulls properties out into variables in one statement:


const { name, age } = employee3;
console.log(name, age);       