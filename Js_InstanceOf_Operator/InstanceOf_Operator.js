//Instanceof Operator
//Meaning
//The instanceof operator is used to check whether an object 
//is an instance of a particular class or constructor function,
//including through inheritance.
//It returns a Boolean value — true or false.

class Employee {
    constructor(name) {
        this.name = name;
    }
}

let emp = new Employee("Gaurav");

console.log(emp instanceof Employee);
console.log(emp instanceof Object);
console.log(emp instanceof Array);
//- emp instanceof Employee → true because emp was created using the Employee class.
//- emp instanceof Object → true because Employee instances inherit from Object.prototype.
//- emp instanceof Array → false because emp is not an array.

let arr = [10, 20, 30];
let obj = { name: "Gaurav" };
let date = new Date();
let set = new Set();
let map = new Map();

console.log(arr instanceof Array);
console.log(obj instanceof Object);
console.log(date instanceof Date);
console.log(set instanceof Set);
console.log(map instanceof Map);

//Using instanceof with Primitive Data Types

let str = "Hello";
let num = 100;
let bool = true;

console.log(str instanceof String);//false
console.log(num instanceof Number);//false
console.log(bool instanceof Boolean);//false

//above are false Because these are primitive values, not instances created using
//constructor functions.

let str1 = new String("Hello");
let num1 = new Number(100);

console.log(str1 instanceof String);
console.log(num1 instanceof Number);
//Here, we explicitly created wrapper objects using the new keyword. Normally, 
// prefer primitive strings and numbers over these wrapper objects.

//instanceof with Inheritance
class Employee {
}

class Tester extends Employee {
}

class AutomationTester extends Tester {
}

let obj1 = new AutomationTester();

console.log(obj1 instanceof AutomationTester);
console.log(obj1 instanceof Tester);
console.log(obj1 instanceof Employee);
console.log(obj1 instanceof Object);
//The instanceof operator normally checks the object's prototype chain, not just 
// the class that directly created the object