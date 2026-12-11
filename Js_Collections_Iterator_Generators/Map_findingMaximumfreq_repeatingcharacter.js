let str="programming";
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

let max = -Infinity;
let maxCharacters = [];

for (let [character, count] of frequency) {

    if (count > max) {

        max = count;
        maxCharacters = [character];

    }
    else if (count === max) {

        maxCharacters.push(character);

    }
}

console.log("Maximum frequency characters:", maxCharacters);
console.log("Maximum frequency:", max);