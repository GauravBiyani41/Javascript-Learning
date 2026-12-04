//normal function 

function sumold(a,b)
{
    return a+b;
}
sumold(10,20);
console.log("Addition of two numbers using the normal function",sumold(10,20));

//function expression 

const addition = function(a,b)
{
    return a+b;
};

console.log("Addition of two numbers using the function expression",addition(10,20));

//arrow function 

const add = (a,b) => a+b;
//add(10,20);
console.log('addition of two numbers is using arrow function:',add(10,20));

const sum = (a,b,c) =>
{
    let result = a+b+c;
    return result;
}

console.log("addition of three number in arrow function is ",sum(100,20,90));

//different ways of creation of an arrow function :==>

const greet= () =>
{
    console.log("Good morning ");
}

greet();

//with one parameter 
const square = a => a*a;
console.log("square of value is ",square(5));

let value = c => c+c;
console.log("double of any value is ",value(10));

//with multiple parameters in an arrow function 

let multipleValueAddition = (a,b,c,d,e) => a+b+c+d+e;
console.log("addition of multiple values are",multipleValueAddition(5,4,6,7,9));

//if the return not written with curly braces in an arrow function then it throws undefined 

let divide = (a,b) => {
   return a/b;
}

console.log("result of the division is ",divide(10,5));

//Returning an Object from an arrow function :===>
const person = () => (
    {
        name:"Gaurav",
        age : "28",
        isStudent : true
    });


console.log("Display person's information ",person());

const getEmployee = () =>
{
    return{
        name : "Gaurav",
        age : "28",
        isStudent : true
    }
}
console.log("Returning values from object through the arrow function is ",getEmployee());

