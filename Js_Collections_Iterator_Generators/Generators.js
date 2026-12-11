//Generator
//Meaning 

//A Generator is a special type of function that can pause its execution, return 
// a value and resume its execution later from where it was paused.

//Unlike a normal function, a generator does not need to execute all its statements 
// in a single function call.

//Generators are created using two important concepts:
//- function* — Declares a generator function.
//- yield — Produces a value and pauses the execution of the function.
//The next() method is used to start or resume its execution.


function* display()
{
    yield "First";
    yield 'Second';
    yield "Third";
}

const generator = display();
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());

//The asterisk can also be written in the following ways:
//function* generate() {}
//function *generate() {}
//function * generate() {}

//2nd example

function* generateNumbers()
{
    console.log("Execution starts");
    yield 10;

    console.log("Execution number 10 ");

    yield 20;

    console.log("Eexecution number 20");

    console.log("Execution  completed");
}

const generator1 = generateNumbers();
console.log(generator1.next());
console.log(generator1.next());
console.log(generator1.next());

//Understanding yield
//The yield keyword produces a value, pauses execution and preserves the current 
//state of the generator.

//3rd example

function* counter()
{
    let count=1;
    yield count;
    count++;
    yield count;
    count++;
    yield count;
    count++;
    yield count;
}

const generator2 = counter();
console.log(generator2.next().value);
console.log(generator2.next().value);
console.log(generator2.next().value);
console.log(generator2.next().value);
console.log(generator2.next().value);

//Difference Between yield and return

function* generate()
{
    yield 10;
    yield 20;
    yield 30;
    return 40;
    yield 50;
}

const generator4 = generate();
console.log(generator4.next().value);
console.log(generator4.next().value);
console.log(generator4.next().value);
console.log(generator4.next().value);
console.log(generator4.next().value);

//The statement yield 50 is never executed because return permanently 
// terminates the generator.

// Feature	                     yield	return
// Produces a value	         Yes	    Yes
// Pauses execution	         Yes	    No
// Terminates execution	     No	       Yes
// Execution can resume	     Yes	    No
// done property	             false	  true
// Multiple values over execution	Yes 	No
//Important interview point: A generator can contain both yield and return statements.

//Difference between iterator and generator 
//An iterator is an object that implements the iterator protocol by providing a 
// next() method, which returns an object containing value and done properties.

//  generator is a special function declared using the function* syntax. 
// It uses the yield keyword to pause its execution and produce values. 
// Its execution resumes whenever the next() method is called.

// When creating a custom iterator, we need to manually implement the next() method,
//  manage the state and return the value and done properties. However, generators
//  automatically handle these responsibilities.

// Generators simplify the implementation of custom iterators and are useful for 
// dynamic test data generation, lazy evaluation and processing large datasets.

// Every generator object is an iterator, but every iterator is not necessarily a 
// generator.

//8. Using Generators with for...of
//Since generators are iterable, we can directly use them with a for...of loop.

function* browsers()
{
    yield "Edge";
    yield "Chrome";
    yield "Safari";
}

for(const browser of browsers())
{
    console.log(browser);
}

//Can We Create an Arrow Generator Function?
// No. JavaScript does not support generator arrow function syntax.
 //const generate = *() => {
   // yield 10;
 //};

// This results in a SyntaxError.

//However, we can create a generator using a function expression.
const generate = function* () {
    yield 10;
    yield 20;
};

console.log([...generate()]);