//includes()
//The includes() method checks whether a specified substring is present
//  anywhere inside a string.

// It returns a Boolean value — true or false.
// Syntax
// string.includes(searchValue, position);
//The second parameter is optional and specifies the starting position of the search.

const str = "I am learning Javascript"
console.log(str.includes("Javascript",5));
console.log(str.includes("I",2));
console.log(str.includes('I'));

console.log("Javascript".includes('java'));

//indexOf
// //The indexOf() method returns the starting index of the first occurrence of a 
// specified substring.

// If the substring is not found, it returns -1.
//syntax is string.indexOf(searchValue, position);
const text = "JavaScript";

console.log("index of the Java in Javascript is",text.indexOf("Java",1));
console.log("index of the Java in Javascript is",text.indexOf("Java",0));
console.log("index of the Java in Javascript is",text.indexOf("Java"));

const str1 = "Java Python Java Selenium Java";

console.log("index of the Java",str1.indexOf("Java",15));
//Interview Mistake 



//lastIndexOf
//The lastIndexOf() method returns the starting index of the last occurrence of 
// a specified substring.
//syntax is : ==>
//string.lastIndexOf(searchedValue,positon)
//if found provideds the index and if not found return the -1

const text3 = "Java Python Java";

console.log(text3.indexOf("Java"));//0
console.log(text3.lastIndexOf("Java"));//12
console.log(text3.lastIndexOf("JavaScript"));//-1
