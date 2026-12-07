let array = [1,2,5,7,20];

let min=Infinity;
let max =-Infinity;
let missing = [];
for(let i=0;i<array.length;i++)
{
    if(array[i]<min)
    {
        min=array[i];
    }

    if(array[i]>max)
    {
        max=array[i];
    }
}

console.log("Max is",max ," Min is",min);

for(let i=min;i<max;i++)
{

    let found = false;
    let value = array[i];

    for(let j=0;j<array.length;j++)
    {
        if(i===array[j])
        {
            found=true;
            break;
        }
    }

    if(!found)
    {
        missing.push(i);
    }

}

console.log("Missing elements in an array are",missing);