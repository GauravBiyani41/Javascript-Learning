//Error Handling 
//Meaning
//Error Handling is a mechanism used to detect and handle 
//errors that occur during program execution so that we can 
//respond appropriately instead of allowing the program to 
//terminate unexpectedly.

//error handling is also refers as gracefully handling the issues
//those are occuring during the normal exeuction of the programe
//without terminating the programme unexpectedly

// Property	          Purpose
//  error.name	      Type of error
//  error.message	  Description of the error
//  error.stack	      Stack trace showing where the error occurred
//  error	          Complete caught value
// //for ex:==>

console.log("programme started");
const employee = undefined;
console.log(employee.name);//type  error
console.log("programme executed completed");
//with error handling 
console.log("programme started")
try{
    const employee = undefined;
    console.log(employee.name);
}
catch(error)
{
    console.log("error had hadppened");
}
console.log("programme completed");

// try	Contains code that might throw an error
// catch	Executes when an exception is thrown inside the try block
// error	Parameter containing the thrown value

//when no error is been cocured 
console.log("programme started");
try{
    const a=10;
    const b=20;
    console.log("addition is",a+b);
}

catch(error)
{
    console.log("inside the catch");
}

console.log("programme completed");


//when error occurred 

try
{
    console.log("value of a is",a);
}
catch(error)
{
    console.log(error);
   // console.log(error.stack);
    console.log(error.name);
}
// Property	Purpose
// error.name	Type of error
// error.message	Description of the error
// error.stack	Stack trace showing where the error occurred
// error	Complete caught value
console.log("outside of the catch now and programme completed");

// //finally Block
// The finally block executes after the try and catch blocks, 
// regardless of whether an exception occurs, under normal JavaScript execution.
// It is mainly used for cleanup activities.

//without an error
try {
    console.log("Inside try");

    console.log(10 + 20);
}
catch (error) {
    console.log("Inside catch");
}
finally {
    console.log("Inside finally");
}

console.log("Execution completed");


//with an error

try {
    console.log("Inside try");

    console.log(a);
}
catch (error) {
    console.log("Inside catch","error name is ",error.name);
}
finally {
    console.log("Inside finally");
}

console.log("Execution completed");

//Can finally execute when try contains a return statement?
//Yes. This is an important output-based interview question.

function display() {
    try {
        console.log("Inside try");
        return 10;
    }
    finally {
        console.log("Inside finally");
    }
}

console.log(display());