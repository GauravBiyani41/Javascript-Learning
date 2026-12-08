//Closure:==>
//Meaning 
//A Closure is a combination of a function and its surrounding lexical environment, 
//which allows the function to access variables from its enclosing scope, even after 
//the outer function has finished executing.

//In simple words:

//A function remembers and can access the variables from the scope in which it was 
// created, even when it is executed later.

function outer()
{
    let a=10;

    function inner()
    {
        console.log("value of a is",a);
    }

    return inner;//return function reference 
}

const result = outer();
result();
console.log(typeof result);
console.log(result());


//through the return inner();

function outer()
{
    let a =10;
    function inner()
    {
        return a;
    }

    return inner();
}

const result1 = outer();
console.log("output is ",result1);
console.log("type of it is",typeof result1);


//Private variable and encapsulations achievable through the closure

function createAccount()
{
    let balance =1000;

    return {
           deposit(amount)
        {
           return balance+=amount;
        },

           withdraw(amount)
        {
            if(amount<=balance)
            {
                balance-=amount;
            }
            else{
                console.log("not able to withdraw as amount is greater than balance avaible");            }
        },

           getBalance()
        {
            return balance;
        }

    };
}

const account = createAccount();
console.log(account.getBalance());

account.withdraw(100);
console.log(account.getBalance());
account.withdraw(800);
console.log(account.getBalance());

account.withdraw(200);
console.log(account.getBalance());


account.deposit(1000);
console.log(account.getBalance());

console.log(account.balance);//Why does account.balance return undefined?
// The balance variable is not a property of the returned object. It is a local 
// variable inside createAccount().
// However, the returned methods retain access to that variable through Closures.

//programme of the counter through the closures 
//Important concept

function counter()
{
    let count=0;

    function updateCounter()
    {
        return count++;
    }

    return updateCounter;
}

let result2= counter();
console.log(result2());
console.log(result2());
console.log(result2());
console.log(result2());
console.log(result2());
console.log(result2());

//through an arrow function 

function counter()
{
    let count =0;

    return () => ++count;
}

const result3 = counter();
console.log(result3());
console.log(result3());
console.log(result3());
console.log(result3());

//Creating multiple independent Closures
// This is another important output-based interview scenario.
function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter1 = counter();
const counter2 = counter();

console.log(counter1());
console.log(counter1());
console.log(counter2());
console.log(counter1());
console.log(counter2());

// Output:
// 1
// 2
// 1
// 3
// 2

// Why does counter2 start from 1?
// Because every invocation of counter() creates a separate lexical environment 
// with its own count variable.

//Closures with Function Parameters
//Closures can retain access to function parameters as well as local variables.

function multiply(number)
{

    return function(value)
    {
        return value*number;
    };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(10));
console.log(triple(20));

//closure with var and let 

const functions=[];

for(var i=0;i<3;i++)
{
    functions.push(function()
    {
      console.log(i);
    });
}

functions[0]();
functions[1]();
functions[2]();
//using let 
const functions1=[];

for(let i=0;i<3;i++)
{
    functions.push(function()
    {
      console.log(i);
    });
}

functions[0]();
functions[1]();
functions[2]();
//The closure is created automatically when counter() returns the inner function. 
// We store that function in a variable (result) so we can call it again and again
//  and keep using the same count. If we don't store it, the count is lost after each 
// call.
function counter() {
    let count = 0;

    return () => ++count;
}
const result4 = counter();
console.log(result4());
console.log(result4());
console.log(counter()());
console.log(counter()());
console.log(counter()());

// "A closure is created when an inner function remembers the variables of its 
// outer function even after the outer function has finished. In this example, counter()
//  returns an inner function that uses count. We store the returned function in result 
// so we can call it multiple times, and every call updates the same private count. 
// If we called counter() fresh each time, we would get a new count every time and the
//  state would be lost.

//The advantages are data privacy, because count cannot be accessed from outside,
//  maintaining state without global variables, and creating multiple independent
//  instances like a and b."

// //double bracket 
// //counter() runs and returns the inner function () => ++count.
// Now the code looks like this in your head: (() => ++count)().
// The second () calls that returned function right away, which gives 1.