let array=[2,3,4,5,3,1,2];
let duplicate=[];
for(let i=0;i<array.length;i++)
{
    let value=array[i];
    let found=false;
    for(let j=i;j<array.length;j++)
    {
        if(array[i]===array[j+1])
        {
          found = true;
          break;
        }
    }
    if(found && !duplicate.includes(value))
    {
        duplicate.push(value);
        
    }
}

console.log("duplicates element present in an array is",duplicate);


let unique = [];

for (let i = 0; i < array.length; i++) {
  let found = false;

  for (let j = 0; j < unique.length; j++) {
    if (array[i] === unique[j]) {
      found = true;
      break;
    }
  }

  if (!found) {
    unique.push(array[i]);
  }
}

console.log("original array ",array)
console.log("unique array that is been created ",unique);