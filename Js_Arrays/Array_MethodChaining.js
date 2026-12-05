const array = [10,20,30,40,50];
//finding element above 20 , multiplying by 2 , then need to do total over it 
const result = array.filter(n => n>20).
               map(n=> n*2).
               reduce(
                (accumulator,currentValue) =>
                {
                    accumulator+=currentValue;
                    return accumulator;
                }
                
            ,0
               );

console.log("result ",result);