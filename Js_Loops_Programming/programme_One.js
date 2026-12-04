//way 1 of implementation 
for(let i=0;i<5;i++)
{
    for(let j=0;j<=i;j++)
    {
        process.stdout.write("*");
    }
    console.log();
}

//way 2 of the implementation 

for(let i=0;i<5;i++)
{
    let row="";
    for(let j=0;j<=i;j++)
    {
        row+="*";
    }
    console.log(row);
}