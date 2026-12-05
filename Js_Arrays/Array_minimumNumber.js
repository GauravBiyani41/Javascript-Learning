const array = [10,20,30,40,5,2,3,4];
const result = array.reduce(
    (accumulator,currentValue)=>
    {

        if(currentValue<accumulator)
        {
          return currentValue;
        }
    return accumulator;
    
    }, Infinity
);

console.log("Smallest value is ",result);