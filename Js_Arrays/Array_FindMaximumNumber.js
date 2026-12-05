const numbers =[10,60,30,20,40];

const result = numbers.reduce(
    (accumulator,currentValue)=>
    {
        if(currentValue>accumulator)
        {
            return currentValue;
        }
        
        return accumulator;

    },-Infinity
);

console.log("largest values is",result);