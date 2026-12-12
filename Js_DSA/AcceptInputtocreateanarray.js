import readline from "node:readline"

const r1 = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

r1.question("Enter the input for an array",(str)=>
{
    let array=str.split(" ").map(Number);
    console.log(array);
    r1.close();
})

//Explanation of the above
//What is readline?
//readline is a built-in Node.js module that allows us to 
// read input from the user, one line at a time.

//Since it is a built-in module, we do not need to install any 
// external package using npm.

//What is createInterface()?
//createInterface() is a method provided by the readline 
// module that creates an interface for communication between
//  our JavaScript program and the user.

//In simple wording, it establishes a connection between the
//  program and the terminal so that we can accept input and 
// display messages.

//Understanding const r1

//Here, r1 stores the readline interface object returned by
//  createInterface().

//We can use this object to access methods such as:
//r1.question();
//r1.close();
//What is process?
//process is a globally available Node.js object that provides
//  information about and control over the currently running
//  Node.js process.

//We do not need to explicitly import it for this example.
//What is stdin?
//stdin stands for Standard Input.

//It is a stream through which the program receives input,
//  typically from the terminal keyboard.

//What is process?
//process is a globally available Node.js object that provides
//  information about and control over the currently running 
// Node.js process.

//We do not need to explicitly import it for this example.
//What is stdin?
//stdin stands for Standard Input.

//It is a stream through which the program receives input, 
// typically from the terminal keyboard.

// //Q1. How do you accept user input in Node.js?
// Node.js provides a built-in readline module. We can create
//  an interface using readline.createInterface() with process.
// stdin and process.stdout, and use the question() method to 
// accept input from the user.

// Q2. What is the difference between process.stdin and process.stdout?
// process.stdin is the standard input stream used to receive
//  input, whereas process.stdout is the standard output stream
//  used to display output.


// Q3. What is the data type of input received from readline?
// The input received through the question() callback is a 
// string. We need to explicitly convert it into a number using
//  Number(), parseInt() or parseFloat() when required.

// Q4. Is readline.question() synchronous or asynchronous?
// It is asynchronous. It registers a callback function that 
// executes after the user provides input. It does not 
// synchronously return the user's answer.

// Q5. Why do we use split() and map() together?
// We use split() to convert the input string into an array of 
// strings, and map(Number) to convert each string element
// into a number.

// Q6. Why do we use r1.close()?
// We use it to close the readline interface after receiving 
// the required input so that the program stops listening for
//  further input.