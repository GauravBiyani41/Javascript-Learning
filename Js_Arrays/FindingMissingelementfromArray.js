let array=[1,2,5,10,20];
let min=Infinity;
let max=-Infinity;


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
console.log("Minimum value is ",min);
console.log("Maximum value is ",max);
let missing=[];
for(let i=min;i<max;i++)
{
let found=false;
for(let j=0;j<array.length;j++)
{
    if(array[j]===i)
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

let array1=[1,2,5,10];
let min1=Infinity;
let max1=-Infinity;


for(let i=0;i<array1.length;i++)
{
    
    if(array1[i]<min1)
    {
      min1=array1[i];
    }

    if(array1[i]>max1)
    {
        max1=array1[i];
    }

}

//another approach 
missing1=[];
for(let i=min1;i<max1;i++)
{
    let found=false;
    if(array1.includes(i))
    {
        found=true;
    }
    if(!found)
    {
        missing1.push(i)
    }
}

console.log("missing elements are",missing1);