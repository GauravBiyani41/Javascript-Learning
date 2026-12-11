//Set
//Meaning
//A Set is a built-in JavaScript collection that stores unique values without 
//allowing duplicate values.

//A Set can store values of any data type, including numbers, strings, booleans, 
//objects and arrays.

let numbers = new Set([10,20,10,20,30,40,10,20]);
console.log(numbers);

//3 different ways to create a set
//1 :==> Creating an empty Set
let number = new Set();
console.log(number);

//2 :==> creating a set from an array 

let data = new Set([10,20,30,100,40,50,0 ,10]);
console.log(data);

//3 :===> Approach 3 — Creating a Set from a String
let text = new Set("banana");
console.log(text);

//4 :==>Approach 4 — Creating a Set with mixed data types
let store = new Set([
    true,
    "string",
    20,
    40,
    50,
    20,
    false,
    "gaurav"
]);

console.log(store);

//Important properties and methods in Set

//Method or property	Purpose
// add(value)	Adds a value
// delete(value)	Removes a specific value
// has(value)	Checks whether a value exists
// clear()	Removes all values
// size	Returns the number of unique values
// values()	Returns an iterator containing values
// keys()	Returns the same values as values()
// entries()	Returns an iterator of value-value pairs
// forEach()	Iterates through the Set


//4.1 add() — Adding values
let numbers1= new Set();
numbers1.add(0);
numbers1.add(10);
numbers1.add(30);
numbers1.add(15);
numbers1.add(25);
numbers1.add(0);
numbers1.add(10);
numbers1.add(true);
numbers1.add("Gaurav");
numbers1.add(13).add(28).add(35);
console.log(numbers1);

//delete():==>delete() — Removing a value

numbers1.delete(35);
console.log(numbers1);

let numbers2 = new Set([10, 20, 30]);

console.log(numbers2.delete(20));

console.log(numbers2);

//has() — Checking whether a value exists

console.log(numbers2.has(20));
console.log(numbers2.has(30));

//size — Finding the number of elements
let numbers3 = new Set([10, 20, 30, 20, 10]);

console.log(numbers3.size);
console.log(numbers3.length);

//clear() — Removing all values

let numbers4 = new Set([10,20,30,40,50,10]);
console.log(numbers4.size);
numbers4.clear();
console.log(numbers4.size);

//. Iterating through a Set
//Approach 1 — Using for...of

let numbers5 = new Set([10,20,30,40,50]);

for(let number of numbers5)
{
    console.log(number);
}

//Approach 2 :==> Approach 2 — Using forEach()
let numbers6 = new Set([10,20,30,40,50]);

numbers6.forEach((n) =>
{
    console.log(n);
})


//Approach 3 — Using values(), keys() and entries()

let numbers7 = new Set([10, 20, 30]);
console.log([...numbers7.values()]);
console.log([...numbers7.keys()]);
console.log([...numbers7.entries()]);

//Can we access Set elements using an index?
console.log(numbers7[0]);//not able to access it using index

//conversion from Array to Set

let array=[10,20,30,40,50];

let set = new Set(array);
console.log(set);

//Conversion set to array using spread syntax

let array1 = [...set];
console.log(array1);

//Set to Array using Array.from()

let set1 = new Set([40,80,120,160,200]);
let array2 = Array.from(set1);
console.log(array2);

//Example 1 — Remove duplicate numbers from an Array

let array3 = [10,20,30,40,50,10,20,30,40,50,60,70,10,20];

let uniqueNumbers = [...new Set(array3)];

console.log(uniqueNumbers);
console.log("min numbers is",Math.min(...uniqueNumbers));
console.log("Max number is ",Math.max(...uniqueNumbers));

let string = "Programming"

let uniquecharacters =[...new Set(string)];
console.log(uniquecharacters);
console.log(uniquecharacters.join(""));

//8 Important tricky questions 

let numbers11 = [10,"10",20,"20",30,"30"];
let set11 = new Set(numbers11);

console.log(set11);
console.log(numbers11.length);
console.log(set11.size);

//Scenario 2 — NaN, undefined and null
let set12 = new Set([
    NaN, NaN,
    undefined, undefined,
    null, null
]);
console.log(set12);
console.log(set12.size);

//Scenario 3 --> Set with Objects

let set13 = new Set([
    {name  : "Gaurav"},
    {name  : "Saurav"}
]);

console.log(set13);
console.log(set13.size);

let employee = {name : "Gaurav"};

let set14 = new Set([
    employee,
    employee,
    employee
])

console.log(set14);
console.log(set14.size);

//how set converts into array
//The Spread Syntax expands the individual values of an iterable collection, 
// such as an Array, String or Set. When we use it inside square brackets [], 
// those expanded values become elements of a new Array.