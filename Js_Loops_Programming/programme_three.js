for(let i=0;i<5;i++)
{
    let row="";

    for(let j=0;j<=i;j++)
    {
        row+="*";
    }
    console.log(row);
}

for(let i=0;i<4;i++)
{
    let row="";
    for(let j=4;j>i;j--)
    {
        row+="*";
    }
    console.log(row);
}