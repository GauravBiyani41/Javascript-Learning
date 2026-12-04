//inverted star pattern 
for(let i=0;i<5;i++)
{
    let row="";
    for(let j=5;j>i;j--)
    {
        row+="*";
    }
    console.log(row);
}