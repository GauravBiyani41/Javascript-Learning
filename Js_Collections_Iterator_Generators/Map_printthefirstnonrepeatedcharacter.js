let str = "programming";
let frequency = new Map();

for(let ch of str)
{
    if(frequency.has(ch))
    {
     frequency.set(ch,frequency.get(ch)+1);
    }
    else
    {
     frequency.set(ch,1);
    }

}

console.log(frequency);

for(let [character,count] of frequency)
{
    if(count===1)
    {
        console.log(character);
        break;
    }

}
//highest occurance of the character 
let max = -Infinity;
let maxCharacter = "";
for(let [character,count] of frequency)
{

    if(count>max)
    {
        max=count;
        maxCharacter=character;

       
    }

}

console.log("maximum frequency of the character is ",maxCharacter,"and freq is",max);