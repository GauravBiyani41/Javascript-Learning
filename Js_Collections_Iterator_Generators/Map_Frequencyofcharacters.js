let str="banana";
let frequency = new Map();

for(let ch of str)
{
    if(frequency.has(ch))
    {
        frequency.set(ch , frequency.get(ch)+1);
    }
    else
    {
        frequency.set(ch,1);
    }

}

console.log(frequency);