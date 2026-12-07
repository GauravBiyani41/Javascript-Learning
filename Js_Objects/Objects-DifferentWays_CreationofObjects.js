//Different ways of creation of the objects 
//Approach 1:==>Object literal 
//This is the simplest and most commonly used approach.

const employee = {
    name:"GAURAV",
    age : 29,
    skils:["Java","Selenium","Javascript"],
    department:"QA",
    isActive:true,
    location:
    {
        city:"Mangrulpir",
        country:"India"
    },
 display: function()
 {
    console.log("Employee details")
 }
}
console.log("Object employee is ",employee);
//Approach 2 : through the new Object();
//Yes, this uses a constructor. Object is a built-in constructor function, and
//  new Object() is a constructor call (it "constructs" a new object). The result 
// is an empty object, exactly the same as {}. The shorter {} form is called an
//  object literal, and it is the one most people use.
const employeeDetails = new Object();

employeeDetails.name = "Gaurav";
employeeDetails.age = 29;
employeeDetails.isActive=true;
employeeDetails.skils=["Java","Selenium","Javascript"];

console.log("Employee details Object is ",employeeDetails);

//Approach 3 :==>
//Using a Constructor Function
//Suppose we want to create multiple employee objects with the same structure.

//Instead of writing each property repeatedly, we can create a reusable 
// constructor function.

function employee(name,age,department,isActive)
{
this.name=name;
this.age=age;
this.department=department;
this.isActive=isActive;
}

const employee1 = new employee("Gaurav",29,"QA",true);
const employee2 = new employee("Saurav",27,'QC',true);

console.log("Employee1 object is ",employee1);
console.log("Employee2 object is ",employee2);


//Approach 4 :===>
//By using the factory function
//it basically create and return the objects 
//A factory function is a regular function that creates and returns an object.

function createEmployee(name ,age ,department,isActive)
{
    return {
        name: name,
        age : age,
        department: department,
        isActive: isActive
    };
}

const employee5 = createEmployee("Gaurav",29,"QA",true);
console.log("employee 5 is",employee5);

//Approach 5 :===>
//using classes

class Employee
{
    constructor(name ,age,department,isActive)
    {
        this.name=name;
        this.age=age;
        this.department=department;
        this.isActive=isActive;
    }
}

const employee6 = new Employee("Gaurav",29,'QA',true);
console.log("Employee6 is ",employee6);

//Approach 6 :==>
//Object.create()
//This method creates a new object with a specified prototype.

const employeesDetails = Object.create(Object.prototype);
employeesDetails.name="Rajat";
employeesDetails.department="QA";
employeesDetails.isActive=true;
employeesDetails.age=29;

console.log("EmployeesDetails is",employeesDetails);


// Comparison of Object creation approaches
// Approach	Uses new?	Recommended usage
// Object Literal	No	Regular objects and test data
// new Object()	Yes	Alternative object creation
// Constructor Function	Yes	Creating similar object instances
// Factory Function	No	Reusable object creation
// Class	Yes	OOP and framework developmentC
// Object.create()	No	Prototype-based object creation