let person ={name:"Gaurav", age:30,isStudent:true,salary:80000};
console.log("Value of the person object is",person);
console.log("Value of the person name is",person.name);
console.log("Data type of the person is",typeof person);

let person1=person;

console.log("Value of the person1 object is",person1);
console.log("Value of the person1 name is",person1.name);
console.log("Data type of the person1 is",typeof person1);

let person2={...person};// it will create a new object with the same properties and values of the person object

console.log("Value of the person2 object is",person2);
console.log("Value of the person2 name is",person2.name);
console.log("Data type of the person2 is",typeof person2);  

console.log("checking the equality of the person and person1",person==person1);
console.log("checking the strict equality of the person and person1",person===person1);

console.log("checking the equality of the person and person2",person==person2);
console.log("checking the strict equality of the person and person2",person===person2);

let array1=[1,2,3,4,5];
console.log("value of the array1 is",array1);
let array2=array1;
console.log("value of the array2 is",array2);   
console.log("checking the equality of the array1 and array2",array1==array2);
console.log("checking the strict equality of the array1 and array2",array1===array2);
console.log("data type of the array1 is",typeof array1);

function addTwoNumbers(a,b)
{
    return a+b;
}

addTwoNumbers(10,20);
let result = addTwoNumbers(10,20);
console.log("Value of the result is",result);
console.log("Data type of the result is",typeof result);
console.log("type of the addTwoNumbers function is",typeof addTwoNumbers);
console.log(addTwoNumbers instanceof Object);

const date = new Date();
console.log("display date ",date);
console.log("get current date",date.getDate());
console.log("get full year",date.getFullYear());