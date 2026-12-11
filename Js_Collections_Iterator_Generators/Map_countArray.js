const array = [10,20,30,40,50,10,20,20,10,30,30,30,40];

let frequency = new Map();

for(let arr of array)
{
    if(frequency.has(arr))
    {
       frequency.set(arr, frequency.get(arr)+1);
    }

    else
    {
    frequency.set(arr,1);
    }
}

console.log(frequency);

//if the count >1 then print the duplicates 

for(let [numbers,count] of frequency)
{
    if(count>1)
    {
        console.log(numbers);
    }
}