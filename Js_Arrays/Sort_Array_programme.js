let array = [20,15,13,17,18,19,10,5,1,3];

for(let i=0;i<array.length;i++)
{
    for(let j=i+1;j<array.length;j++)

        if(array[i]>array[j])
        {
            let temp=array[j];
            array[j]=array[i];
            array[i]=temp;
        }
}

console.log("ascending order of an array is",array);

for(let i=0;i<array.length;i++)
{
    for(let j=i+1;j<array.length;j++)

        if(array[i]<array[j])
        {
            let temp=array[j];
            array[j]=array[i];
            array[i]=temp;
        }
}

console.log("descending order of an array is",array);
