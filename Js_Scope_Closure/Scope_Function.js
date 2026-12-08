//Function scope 
//Function scope means that variables declared locally inside a function are 
// accessible within that function and its nested scopes, but not directly outside it.

function value()
{
   var a=20;
    console.log("value of a is ",a);
}

value();
//console.log("outside function ,value of a is",a);


function display() {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log(a);
    console.log(b);
    console.log(c);
}

display();

//same variables can be declared and initialize in the different functions

function first() {
    let number = 10;
    console.log(number);
}

function second() {
    let number = 20;
    console.log(number);
}

first();
second();