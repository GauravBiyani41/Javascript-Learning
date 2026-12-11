let setence = "my name is gaurav";
let array = setence.split("");
let updatedStr="";
for(let i=0;i<array.length;i++)
{
    let str = array[i];
    if(i == 0 || array[i-1] == ' ')
    {
      str=str.toUpperCase();
    }

    else
    {
        str=str.toLowerCase();
    }
updatedStr+=str;
}

console.log(updatedStr);