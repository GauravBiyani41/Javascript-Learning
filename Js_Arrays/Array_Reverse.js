const numbers = [10,20,30,40,35,25];
console.log("reversed the numbers array ",numbers.reverse());

const fruits = ["Apple","Mango","strawberry","orange","blueberry"];
console.log("reversed the fruits",fruits.reverse());

console.log("reversed the numbers array ",numbers.toReversed());//creates a new copy of an array and not modify the earlier array 
console.log("reversed the numbers array ",numbers);
//without modifying the original array 
const reversed = [...numbers].reverse();

console.log("without modifying the original array ",reversed);