/*const numbers =[10,20,30,40];

function display(numbers)
{
    console.log("numbers are",numbers);

}

numbers.forEach(display);//here display function is basically callback function

//forEach method in JS is basically used to call callback function for each element 
//of an array 
//The forEach() method executes a callback function once for each assigned element of an array.

//traditional for loop to iterate 

for(let i=0;i<numbers.length;i++)
{
    console.log(numbers[i]);
}

//for....of loop 
console.log("using the for of loop for iterating an array elements")
for(const number of numbers)
{
    console.log(number);
}*/

//using forEach and arrow function to display the array element 
//console.log("using the forEach method");
//numbers.forEach(number =>
//{
 //   console.log(number);
//}
//);

//Different ways of writing a forEach Method 
//1. using the anonyms function 

/*const numbers = [10,20,30,40,50];

numbers.forEach(function display(number)
{
    console.log(number);

})

//2 using the named function 
console.log("using the named function way of implementation of the foreach method")
function display(numbers)
{
console.log(numbers);
}

numbers.forEach(display);

// using an arrow function 

console.log("using an arrow function");
numbers.forEach(number =>
{
    console.log(number);
}
)

//using concise arrow function 

console.log("using the concise arrow function");
numbers.forEach(number=>console.log(number));

//parameters of the forEach methods are :===>

const browsers = ["chrome","edge","safari"];

browsers.forEach((element,index,array) =>
{
    console.log("element",element);
    console.log("index",index);
    console.log("array :",array);

})

//Can we create a new array using forEach()?
//Yes, but we must do it manually.

const numbersnew = [10, 20, 30];

const result = [];

numbersnew.forEach(number => {
    result.push(number * 2);
});

console.log(...result);*/

//Can we use break or continue in forEach()?
//No. We cannot directly use break or continue to control the forEach() iteration from inside its callback.

//map() method of an array :===>
//same as that of forEach , calling callback function as number of the time the 
//element in an array and performing action as needed and create a new array with returned elements

const a =[10,20,30,40,50];

const stored = a.map(numbers =>
{
    return numbers*2;
}
)

console.log("new elements that is been stored ",stored);
console.log("old elements that is been stored ",a);

//different ways of creation of maps 

const stored2 = a.map(numbers => numbers*2);
console.log("new elements that is been stored ",stored2);
console.log("old elements that is been stored ",a);

//using named method 
 let result =[];
function stored3(a)
{
 result = a*2;
 return(result);
}

const stored4=a.map(stored3);
console.log("new elements that is been stored ",stored4);
console.log("old elements that is been stored ",a);


//Shorter approach using implicit return
const numbers = [10, 20, 30, 40];

const result5 = numbers.map(number => number * 2);

console.log(result5);

//Example 2 — Calculate squares
const numbersnew = [1, 2, 3, 4, 5];

const result6 = numbersnew.map(number => number * number);

console.log(result6);

//Example 3 — Convert strings into uppercase
const browsers = ["chrome", "edge", "firefox"];

const result8 = browsers.map(browser =>
    browser.toUpperCase()
);

console.log(result8);

//Example 4 — Using index with map()
const browsers2 = ["Chrome", "Edge", "Firefox"];

const result9 = browsers2.map((browser, index) => {
    return `${index + 1}. ${browser}`;
});

console.log(result9);

//Example 5 — Missing return statement
//This is an important tricky interview question.
const numbers1 = [10, 20, 30];

const result1 = numbers.map(number => {
    number * 2;
});

console.log(result1);


//Output:
//[undefined, undefined, undefined]


//Because we used curly braces but did not return any value, each callback execution returns undefined.

//Example 6 — Using a condition with map()
const numbers2 = [10, 20, 30, 40];

const result2 = numbers2.map(number => number > 25);

console.log(result2);


//Output:
//[false, false, true, true]


//This is an important concept.

//map() does not select elements satisfying a condition. It stores whatever value the callback returns for each element.

//Important review oriented question 
const numbers3 = [10, 20, 30];

const result3 = numbers.forEach(n => n * 2);

const result4 = numbers.map(n => n * 2);

console.log(result3);//undefined
console.log(result4);//prints as array returns 

//forEach always returns undefined, no matter what your callback returns.
//  It ignores the callback's return values. map collects each returned value into 
// a new array and returns that array.

//Interview-ready answer
//The forEach() method is used to iterate over an array and perform an operation on 
// each element. It does not return a new array.

//The map() method also iterates over array elements, but it returns a new array
// containing the transformed values returned by the callback function.

//For example, if I want to log every product price, I can use forEach(). If I want 
// to calculate discounted prices for all products and store them in a new array, 
// I would use map()