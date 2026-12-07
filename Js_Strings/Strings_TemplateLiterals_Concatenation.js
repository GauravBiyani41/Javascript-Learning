// //concatenation
// //Concatenation means combining two or more strings into a single string.
// //Different Approaches to concatenate are as follows :==>
// 1. Using the + operator
const str1 = "Javascript";
const str2 = "Automation";

const result = str1 + " " + str2;
console.log(result);


//using concat method approach 2 :===>

const firstName = "Gaurav";
const lastName = "Biyani";

const fullName1=firstName.concat(lastName);
const fullName2 = firstName.concat(" ", lastName);
const fullName = firstName.concat(" ",lastName," ",firstName);
console.log(fullName);
console.log(fullName1);
console.log(fullName2);

//Template literal 3rd approach
//Template Literals were introduced in ES6 and provide an easier and more readable
//  way to create strings containing variables, expressions and multiline text.
//syntax is `Text ${variable} Text`
const a=10;
const b =20 ;
const result1 = `value of a is ${a} , value of b is ${b} and addition is ${a+b}`;
console.log("result is ",result1);
console.log(typeof result1);

const browser = "chrome";

console.log(`Executing test on ${browser.toUpperCase()}`);

//function calling 

function addition(a, b) {
    return a + b;
}

console.log(`Addition result is ${addition(10, 20)}`);