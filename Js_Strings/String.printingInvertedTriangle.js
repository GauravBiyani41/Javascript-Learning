let count=0;
for(let i=5;i>0;i--)
{
    
   for(let k=5;k>=i;k--)
    {
      process.stdout.write(" ");
         }
    for(let j=0;j<i;j++)
    {
       
      process.stdout.write(String.fromCharCode(65+count)+" ");
      count++;

    }
    console.log();

}

