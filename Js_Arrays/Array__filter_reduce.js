//What is filter()?
//The filter() method creates a new array containing only the elements that satisfy a specified condition.

//The callback returns a truthy or falsy value. Elements for which the callback returns a truthy value are included in the result.
//Syntax
//const result = array.filter((element, index, array) => {
   // return condition;
//);

/*const a = [10,20,30,40,50];

let result = a.filter(number =>number>=25);
console.log("result is ",result );

let newresult = result.filter((element,index,array)=>
{
    console.log("element is",element);
    console.log("index is",index+1);
    console.log("array is",array);

    return element>=50;
}
) 

console.log("new result is ",newresult);

//Example 1 — Find all numbers greater than 25
const numbers = [10, 20, 30, 40, 50];

const result1 = numbers.filter(number => number > 25);

console.log(result1);
console.log(numbers);

//Example 2 — Find even numbers
const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];

const result2 = numbers2.filter(number =>
    number % 2 === 0
);

console.log(result2);

//Example 5 — Filtering falsy values
const values = [
    10, 0, null, 20, undefined, false, "", 30, NaN
];

const result3 = values.filter(value => Boolean(value));

console.log(result3);


//Output:
//[10, 20, 30]
//aove can also be return as below 
const result5 = values.filter(Boolean);


//11. Difference between map(), filter() and find()
//consider the following code:
const numbers5 = [10, 20, 30, 40, 50];

console.log(numbers5.map(n => n > 25));

console.log(numbers5.filter(n => n > 25));

console.log(numbers5.find(n => n > 25));


//Output:
//[false, false, true, true, true]
//[30, 40, 50]
//30

//Reduce Method 
//12. What is reduce()?
//The reduce() method processes array elements and combines them into a
//  single accumulated result.

//This result can be a number, string, object or even another array.

//It is commonly used for calculating totals, counting occurrences, finding maximum
//  values and grouping data.

//Understanding the reduce() syntax
/*array.reduce(
    (accumulator, currentValue, index, array) => {
        return updatedAccumulator;
    },
    initialValue
);


Parameter	           Meaning
accumulator	====>       Stores the accumulated result
currentValue ===>	    Current array element
index	    ========>   Current element index
array        ======>	Original array
initialValue  ====>	    Starting value of the accumulator

*/

/* 
syntax of the reduce method 
array.reduce((accumulator , currentvalue , index , array) =>
{ return accumulator+currentValue
    },initialValue);
*/

const array = [10,20,30,40];

let resultnew = array.reduce((acc,curr)=>{
return acc+curr},0);
console.log(resultnew);

//concise way of writing 

let newresult = array.reduce((acc,curr)=>acc+curr,0);
console.log(newresult);

//Example — Empty array
const numbers = [];

const result = numbers.reduce((acc, curr) => acc + curr, 0);

console.log(result);


//Output: 0

//Without an initial value:
const numbers5 = [];

const result5 = numbers.reduce((acc, curr) => acc + curr);


//Output:
//..TypeError: Reduce of empty array with no initial value

//Example 1 — Multiplication of all numbers
const numbers6 = [2, 3, 4, 5];

const result6 = numbers.reduce((acc, curr) => {
    return acc * curr;
}, 1);

console.log(result6);


//Output: 120