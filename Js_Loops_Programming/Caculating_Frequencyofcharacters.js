let fruit="My name is Gaurav Biyani";
let string = fruit.toLowerCase();

let array=string.split("");

for(let i=0;i<array.length;i++)
{
    let value=array[i];
    let alreadyCounted=false;
    let count=0;

    for(let k=0;k<i;k++)
    {
        if(value===array[k])
        {
            alreadyCounted=true;
        }
    }
    
    if(alreadyCounted || value ==" ")
    {
        continue;
    }

    for(let j=0;j<array.length;j++)
    {
        if(value===array[j])
        {
            count++;
        }
    }

    console.log("character ",value,"frequency of occurence is ",count);
}