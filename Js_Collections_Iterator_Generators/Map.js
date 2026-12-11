//Map 
// Meaning 
//A Map is a built-in JavaScript collection used to store data in key-value pairs,
//where every key must be unique.

//Unlike ordinary Objects, Map allows values of any data type to be used as keys,
//including numbers, strings, booleans, objects and functions.


let employee = new Map([
    ["name","Gaurav"],
    ["Department","QA"],
    ["Experience",5],
    ["isActive",true]
])

console.log(employee);

// //Map	                                map()
// Built-in collection	                    Array method
// Stores key-value pairs	                Transforms Array elements
// Created using new Map()	                Called using array.map()
// Returns a Map object when constructed	Returns a new Array

//Different Approaches to create a Map
//Approach 1 :===> Create an empty Map

let map = new Map();
console.log(map);

//Approach 2 :===> With predefined set of values 

let details = new Map([
    ["name","Gaurav"],
    ["Experience",5]
])

console.log(details);

//Approach 3 :===> Approach 3 — Create a Map using the set() method

let employeeDetails = new Map();
employeeDetails.set("name","Gaurav");
employeeDetails.set("Department","QA");
employeeDetails.set("Experience",5);
console.log(employeeDetails);


//Important Map properties and methods
// Method or property  Purpose
// set(key, value)	   Adds or updates a key-value pair
// get(key)	           Retrieves the value associated with a key
// has(key)	           Checks whether a key exists
// delete(key)	       Removes a key-value pair
// clear()	           Removes all key-value pairs
// size	               Returns the number of entries
// keys()	           Returns an iterator containing keys
// values()	           Returns an iterator containing values
// entries()	       Returns an iterator containing key-value pairs
// forEach()	       Iterates through the Map


//1.  set() — Adding and updating values
let employee1 = new Map();

employee1.set("name", "Gaurav");
employee1.set("department", "QA");
employee1.set("experience", 5);

console.log(employee1);
employee1.set('experience',6);
console.log(employee1);

//2 get() — Retrieving a value
let details2 = new Map([
    ["name","Gaurav"],
    ["Department",'QA'],
    ["Experience",6]
])

console.log(details2.get("name"));
console.log(details2.get("isActive"));
console.log(details2.get("Experience"));

//3 . has() — Checking whether a key exists
let employee3 = new Map([
    ["name", "Gaurav"],
    ["department", "QA"]
]);

console.log(employee3.has("name"));
console.log(employee3.has("salary"));
console.log(employee3.has("Gaurav"));

//delete() — Removing an entry

let employee11 = new Map([
    ["name","Gaurav Biyani"],
    ["department","QA"],
    ["isActive",true],
    ["employeeID",12345],
    ["salary",100000]
])

console.log(employee11);
console.log(employee11.delete("isActive"));
console.log(employee11);

//size — Counting entries
console.log(employee11.size);
console.log(employee11.length);//it not works and return undefined

//clear() — Removing all entries
employee11.clear();
console.log(employee11);


//Iterating through a Map
let maps= new Map([
     ["names","Gaurav"],
     ["Experience",5],
     ["Department",'QA'],
     ["isActive",true]
])
console.log(maps);
for(let keys of maps.keys())
{
    console.log(keys);
}

for(let values of maps.values())
{
    console.log(values);
}

for(let [keys,values] of maps)
{
    console.log(`${keys} is ${values}` );
}

for (let entries of maps.entries())
{
    console.log(entries);
}

//Converting Map into Array using Spread Syntax
let maps1= new Map([
     ["names","Gaurav"],
     ["Experience",5],
     ["Department",'QA'],
     ["isActive",true]
])
console.log(maps1);
let array = [...maps1];
console.log(array);
let keys = [...maps1.keys()];
console.log(keys);
let values =[...maps1.values()];
console.log(values);

//Convert using Array.from()
console.log(Array.from(maps1));

// This produces the same array of key-value pairs as [...employee].
// Conversion	            Syntax
// Array to Map	            new Map(array)
// Map to Array	            [...map]
// Map keys to Array	    [...map.keys()]
// Map values to Array	    [...map.values()]
// Map entries to Array	    Array.from(map)

//7. Important tricky scenarios
//Scenario 1 — Duplicate keys

let numbers = new Map([
    [1, "One"],
    [2, "Two"],
    [1, "Updated One"]
]);

console.log(numbers);
console.log(numbers.size);

//Scenario 2 — Keys with different data types
let values13 = new Map();

values13.set(10, "Number");
values13.set("10", "String");
values13.set(true, "Boolean");

console.log(values13.size);

console.log(values13.get(10));
console.log(values13.get("10"));

//Scenario 3 — Objects as Map keys
let employee15 = { id: 101 };
let employee2 = { id: 101 };

let map15 = new Map();

map15.set(employee15, "QA Engineer");
map15.set(employee2, "Developer");

console.log(map15.size);
console.log(map15.get(employee15));
console.log(map15.get({ id: 101 }));

//Scenario 4 — Difference between get() and has()
let map17 = new Map();

map17.set("salary", undefined);

console.log(map17.get("salary"));
console.log(map17.get("age"));

console.log(map17.has("salary"));
console.log(map17.has("age"));