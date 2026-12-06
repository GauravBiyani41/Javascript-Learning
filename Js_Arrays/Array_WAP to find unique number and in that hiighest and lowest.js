let array=[2,4, 5,6,7,8, 7, 9,3,2,,3,4,6,5,,1,4,0];
let unique=[];

for(let i=0;i<array.length;i++)
{
    let found = true;
    let value=array[i];

    for(let j=i+1;j<array.length;j++)
    {
        if(array[i]===array[j])
        {
            found=false;
            break;
        }
    }

    if(found)
    {
        if(value===undefined)
        {
            //continue;
            
        }
        else{
            unique.push(value);
        }
        
    }
}

console.log("unique elements in an array is",unique);

//let min=Infinity;
let min=unique[0];
let max=unique[0];
//let max=-Infinity;

for(let i=0;i<unique.length;i++)
{
    if(unique[i]<min)
    {
        min=unique[i];
    }

    if(unique[i]>max)
    {
        max=unique[i];
    }
}

console.log("Max value is ",max,"Min values is",min);
