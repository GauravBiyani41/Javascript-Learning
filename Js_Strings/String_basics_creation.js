//String is basically primitive data type and it is basically collection of the characters
//used to display collection of characters or any textual information 
//It is immutable in nature and that is bassically once created and not able to change
//if trying to update it performing some actions on it then new string is been 
//getting created 

// A string is a primitive data type that represents a sequence of characters.
// It is used to store and display textual information.
// Strings are immutable: once created, their characters cannot be changed.
// Operations like toUpperCase() or replace() do not modify the original string;
// they return a new string instead.

//Creation of the string with different ways 

//using double quotes
const str = "Javascript";
const text = "Learning";

console.log(`I am ${text} ${str}`);//through the back tick we are able to perform the string interpolation

console.log('I am ${text} ${str}');
console.log("I am ${text} ${str}");

//Backticks create a template literal. Inside it, ${ } inserts the value of a
//  variable or expression into the string. That insertion is called string 
// interpolation.

//A more precise version is: "Backticks (template literals) let us insert 
// variables into a string with ${}."

// console.log(typeof 'Javascript');
// console.log(typeof "Javascript");
// console.log(typeof 'Javascript');

//creation of the string using the string literal, Literal (typed directly in quotes)
const a = "Javascript"
//// function call, a conversion (not a constructor), Normal function call (converts a value to a string)
const b = String("text");

//// constructor call (creates a String object)
const c = new String("user");
//What is a constructor?

//A constructor is a special function used with the new keyword to create (construct) 
// a new object and set it up.

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log("String constaining in a is",a);
console.log("String constaining in b is",b);
console.log("String constaining in c is",c);


//checking equallity 
const a1="Javascript";
const b1=String("Javascript");

const c1 =new String("Javascript");

console.log("checking equality between a1 and b1",a1==b1);
console.log("checking strict equality between a1 and b1",a1===b1);

console.log("checking equality between b1 and c1",b1==c1);
console.log("checking strict equality between b1 and c1",b1===c1);

console.log("checking equality between a1 and c1",a1==c1);
console.log("checking strict equality between a1 and c1",a1===c1);



