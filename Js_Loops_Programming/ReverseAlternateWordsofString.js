const str = "My name is Gaurav";

let array=str.split(" ");

let revStr=[];

for(let i=0;i<array.length;i++)
{
    let revString=array[i].toString();
    let revWord="";
    if(i%2==1)
    {
    for(let j=revString.length-1;j>=0;j--)
    {   
        revWord+=revString.charAt(j);
    }
    revWord+=" ";
}
else
{
    revWord+=revString+" ";
}
    revStr.push(revWord);
}

let reverseStr =revStr.join("");
console.log(reverseStr);