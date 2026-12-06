//string follows the zero based indexing same as that of an array
let a ="Javascript";
console.log(a[0]);
console.log(a[a.length-1]);

console.log(a[-1]);
console.log(a[20]);
console.log(a[a]);

a[0]='b';
console.log("value of updated string a is ",a);
a.toUpperCase();
console.log("now againupdated is a ",a);//string is an immutable in nature

a="Java";
console.log("value of a is",a);//here we are not updating it , we are reassining it 

//You are not changing the string "Javascript". Strings are immutable, 
// so it can never be edited. The variable a is simply pointed at a different string, 
// "Java". That is reassignment, not updating the old string.

// Difference between Arrays and Strings
// Feature	Array	String
// Data type	Non-primitive	Primitive
// typeof	object	string
// Indexing	Zero-based	Zero-based
// Mutable	Yes	No
// length property	Yes	Yes
// for...of loop	Supported	Supported
// push() and pop()	Supported	Not supported
// Spread Syntax	Supported	Supported

