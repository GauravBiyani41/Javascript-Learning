for(let i=5;i>0;i--)
{  
    for(let j=5;j>i;j--)
    {
        process.stdout.write(" ");
     
    }

    for(let k=0;k<i;k++)
    {
        process.stdout.write(" *");
    }

    console.log();
}