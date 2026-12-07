//Objects
//Objects are particularly useful for handling API responses, JSON data, test data,
//browser configurations and Page Object Models.
//Object definition:==>
//An object is a non-primitive data type used to store a collection of related 
// information in the form of key-value pairs, also called properties.

const employee =
{
    name:"Gaurav",
    age:29,
    department:"QA",
    isActive:true
}

console.log("Employee details are ",employee);
console.log("Data type of the employee",typeof employee);

//Objects can store different types of the data
//An object can store primitive values, arrays, other objects and functions.

const employee1 = {
    name: "Gaurav",
    experience: 5,
    isActive: true,
    manager: null,
    skills: ["Java", "Selenium", "JavaScript"],
    address: {
        city: "Nashik",
        country: "India"
    },
    display: function() {
        console.log("Employee details");
    }
};

console.log("Object employee1 is",employee1);