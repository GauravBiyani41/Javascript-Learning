//"use strict";
//console.log(typeof a);
let c;
var b;
console.log("value of the a with let keyword",c);
console.log("value of the b with var keyword",b);

let a=10;
a=20;
a=a+10;
console.log("value of the a with let keyword after reassigning",a);

b=30;
b+=10;
console.log("value of the b with var keyword after reassigning",b); 

let d ;
console.log("value of the d with let keyword",d);
console.log(typeof d);
//console.log("value of the e with let keyword",e);
let e
console.log("value of the e with let keyword",e);

//let customerName="Gaurav",age=28,isStudent=true,salary=50000.50;
//console.log("name of the customer is"+customerName+"age is"+age+"is he is student"+isStudent+"salary is",salary);

var customerName="Gaurav",age=28,isStudent=true,salary=50000.50;
console.log("name of the customer is"+customerName+"age is"+age+"is he is student"+isStudent+"salary is",salary);

if(true)
{
    var x=10;
    console.log("value of the x with var keyword",x);
}

console.log("value of the x with var keyword outside the block",x);

var z=20;
var z;
console.log("value of the z with var keyword",z);
var k;
function testVar()
{
    var k=30;
    console.log("value of k inside the function is ",k);
}

console.log("value of k outside the function is ",k);

browserName="Chrome";

if(true)
{
browserName="Firefox";
console.log("value of the browserName inside the block is ",browserName);       

}   

console.log("value of the browserName outside the block is ",browserName);

//let testuser = "Gaurav";
//let testuser = "HG";
//value =100;
let value;
console.log("value of the value with let keyword",value);

let price1 =10;
console.log("value of the price with let keyword",price1);
let price=20;

let newprice=10;
{
    let oldprice=20;
    console.log(newprice+oldprice);
}

console.log(newprice);

/*actualprice=100;
let actualprice;
console.log("value of the actualprice with let keyword",actualprice);//throws error because we are trying to access the variable before it is declared. This is called temporal dead zone.  
*/

//Constant Variables
const pi=3.14;
//const pi=3.14159; //throws error because we are trying to reassign the value of a constant variable. Constant variables cannot be reassigned.
//const pi=31.4; //throws error because we are trying to redeclare the constant variable. Constant variables cannot be redeclared.

if(true)
{
   //console.log("value of the pi inside the block is ",pi);
    const pi=3.14159;
    console.log("value of the pi inside the block is ",pi);         
}
console.log("value of the pi outside the block is ",pi); //prints 3.14 because the value of pi inside the block is not accessible outside the block. This is called block scope.

const customerName1="Gaurav";
console.log("value of the customerName1 with const keyword",customerName1);

const numbers =[1,2,3,4,5];
console.log("value of the numbers with const keyword",numbers);
numbers.push(6);
console.log("value of the numbers with const keyword after push",numbers);
numbers[0]=10;
console.log("value of the numbers with const keyword after changing the first element",numbers);

const xy =10;
{
   // console.log("value of the xy"+xy);//prints 10 because the value of xy inside the block is not accessible outside the block. This is called block scope.
    const xy=20;
    console.log("value of the xy inside the block is ",xy);
}
console.log("value of the xy outside the block is ",xy); //prints 10 because the value of xy inside the block is not accessible outside the block. This is called block scope.

const person={
    name:"Gaurav",
    age:28,
    isStudent:true
}
Object.freeze(person); //freezes the object so that its properties cannot be changed.
console.log("value of the person with const keyword",person);
person.name="HG"; //throws error because we are trying to change the value of a property of a frozen object.
console.log("value of the person with const keyword after changing the name property",person);
person.age=30; //throws error because we are trying to change the value of a property of a frozen object.
console.log("value of the person with const keyword after changing the age property",person);