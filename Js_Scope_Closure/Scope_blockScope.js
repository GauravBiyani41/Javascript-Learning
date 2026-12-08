//Block scope 
//Block scope is basically group of code enclosed in the curly braces 
//like if block, for loop
//A block is generally a group of statements enclosed within curly braces.
// For example, if blocks, loop bodies and standalone blocks.

// Variables declared using let and const are block-scoped.

// Variables declared using var are not restricted to ordinary blocks.

if (true) {
    var a = 10;

    console.log(a);
}

console.log(a);

//block scope using let 

if (true) {
    let a = 10;

    console.log(a);
}

console.log(a);//reference error

//2
if (true) {
    const a = 10;

    console.log(a);
}

console.log(a);//reference error

//combining all 3 

function display() {

    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);
    console.log(b);//reference error
    console.log(c);
}

display();


//block scope with loops with var

for (var i = 0; i < 3; i++) {
    console.log("inside the loop",i);
}

console.log("Outside loop:", i);


//block scope with loops with let

for (let i = 0; i < 3; i++) {
    console.log("inside the loop",i);
}

console.log("Outside loop:", i);

// //Why do we generally prefer let in loops?
// It prevents unnecessary accessibility of the loop counter outside the loop and 
// reduces the possibility of accidental variable modifications.

//VARIABLE SHADOWING 
//Variable Shadowing occurs when a variable declared in an inner scope has the
//same name as a variable in an outer scope.
//FUNCTIONAL SHADOWING
let a = 10;

function display() {
    let a = 20;

    console.log(a);
}

display();

console.log(a);

//BLOCK SHADOWING 

let a = 10;

{
    let a = 20;

    console.log(a);
}

console.log(a);

//tricky questions 

var a = 10;

{
    var a = 20;

    console.log(a);//20
}

console.log(a);//20