//StartsWith
//The startsWith() method checks whether a string begins with a specified substring.
//string.startsWith(searchValue, position);
// console.log(null==undefined)
// console.log(null==NaN)
// console.log(NaN==undefined)
// console.log(null===undefined)

const text = "JavaScript Automation";

console.log(text.startsWith("Java"));//true
console.log(text.startsWith("JavaScript"));//true
console.log(text.startsWith("Automation"));//false
console.log(text.startsWith("java"));//false

//with position parameter

const text1 = "JavaScript";

console.log(text1.startsWith("Script"));
console.log(text1.startsWith("Script", 4));

//endsWith():==>
//The endsWith() method checks whether a string ends with a specified substring.

// Syntax :==> string.endsWith(searchValue, endPosition);

const text2 = "JavaScript Automation";

console.log(text2.endsWith("Automation"));
console.log(text2.endsWith("tion"));
console.log(text2.endsWith("JavaScript"));

const text3 = "JavaScript";

console.log(text3.endsWith("Java"));
console.log(text3.endsWith("Java", 4));

//search()===>
//The search() method searches a string using a regular expression and returns the
// index of the first matching occurrence.
//If no match is found, it returns -1.
//string.search(pattern);
const text4 = "JavaScript Automation";

console.log(text4.search("Automation"));
console.log(text4.search("Python"));

const text5 = "JavaScript Automation";

console.log(text5.indexOf("JavaScript"));

console.log(text5.lastIndexOf("JavaScript"));
console.log(text5.search(/javascript/i));

const text6 = "Order ID: 123456";

console.log(text6.search(/\d/));