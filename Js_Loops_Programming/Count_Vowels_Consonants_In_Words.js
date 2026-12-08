let str="Gaurav";
let array=str.split("");

let countA=0,countE=0,countI=0,countO=0,countU=0,consonanat=0;

for(let i=0;i<array.length;i++)
{
    let ch=array[i].toString();
    if(ch==='A'||ch==='a')
    {
        countA++;
    }
   else if(ch==='A'||ch==='a')
    {
        countA++;
    }
   else if(ch==='E'||ch==='e')
    {
        countE++;
    }
   else if(ch==='I'||ch==='i')
    {
        countI++;
    }
  else  if(ch==='O'||ch==='o')
    {
        countO++;
    }
    else  if(ch==='U'||ch==='u')
    {
        countU++;
    }

    else
    {
        consonanat++;
    }
}

console.log("Vowel A or a appears :",countA);
console.log("Vowel E or e appears :",countE);
console.log("Vowel I or i appears :",countI);
console.log("Vowel O or o appears :",countO);
console.log("Vowel U or u appears :",countU);
console.log("Consonant appears  :",consonanat);