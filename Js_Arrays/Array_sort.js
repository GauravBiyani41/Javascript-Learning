//sort() Method
//The sort() method is used to arrange array elements in a particular order.
//It modifies the original array and returns that same array.

const fruits = ["Mango","Orange","Apple","Banana","Blueberry"];
console.log(fruits.sort());

const numbers = [10,5,8,2,100,40];
console.log("numers sorted as",numbers.sort());
const ordered =[];

for(let i=0;i<numbers.length;i++)
{
    
    for(let j=i+1;j<numbers.length;j++)
    {
      if(numbers[i]>numbers[j])
        {
            let temp=numbers[i];
            numbers[i]=numbers[j];
            numbers[j]=temp;
        }
    }
}

console.log(...numbers);

//Ascending sort using sort method 

const array = [10,2,3,1,5,6];
//let result = array.sort((a,b) => a-b);
//console.log('result is ',result);

//let desc = array.sort((a,b) => b-a);
//console.log("result is",desc);
//sorting without modifying the original array

let newarray = [...array].sort((a,b)=>a-b);
console.log("original array ",array);
console.log("sorted array",newarray);

let descarray =[...array].sort((a,b)=>b-a);
console.log("original array ",array);
console.log("sorted array",descarray);