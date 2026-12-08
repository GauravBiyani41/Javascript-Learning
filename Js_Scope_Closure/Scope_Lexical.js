//Lexical Scope
//Lexical Scope means that a function's access to variables is determined by where
// that function is defined in the source code.
//In simple words, an inner function can access variables from its surrounding outer
// functions.

// //scope chain definition :==>
// //When JavaScript tries to access a variable, it first searches the current scope.

// If the variable is not found, it searches the surrounding scope. 
// This process continues outward until the variable is found or no enclosing scope 
// remains.

// This process is called variable resolution through the Scope Chain.

function outer()
{
    let a=20;

    function inner()
    {
        console.log("value of a is ",a);
    }
    inner();
}

outer();


function outer()
{

    function inner()
    {
        let a=20;
    }
    inner();

    console.log("value of a is ",a);
}
outer();



let a=20;
function outer()
{
    let b=10;

    function inner()
    {
        let c=20;
        console.log("addition is ",(a+b+c));
    }

    inner();
}

outer();

//Important Interview question below 
//lexical scope depends on the where function is been defined 

let a1 = 50;


function execute() {
    let a1 = 20;

    display();
}
function display() {
    console.log(a1);
}

execute();