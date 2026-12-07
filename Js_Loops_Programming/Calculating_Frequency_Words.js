const statement ="My name is Gaurav is name is is my";
const str = statement.toLowerCase();
const array=str.split(" ");

for(let i=0;i<array.length;i++)
{
    let count=0;
    let alreadyCounted=false;
    value=array[i];

    for(let k=0;k<i;k++)
    {
        if(value===array[k])
        {
            alreadyCounted=true;
        }
    }

    if(alreadyCounted)
    {
        continue;
    }

    for(j=0;j<array.length;j++)
    {
        if(value===array[j])
        {
            count++;
        }
    }

    console.log("Word is",value,"frequency is",count);
}
