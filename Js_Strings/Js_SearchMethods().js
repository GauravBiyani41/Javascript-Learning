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

