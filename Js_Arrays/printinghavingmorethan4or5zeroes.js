let array =[1005003, 70102, 90001007, 50050];
let result=[];


for(let i=0;i<array.length;i++)
{
    let count=0;
    let value=array[i];
    let str=value.toString();
    for(let j=0;j<str.length;j++)
    {
        let char = str.charAt(j)
        if(char === "0")
        {
        count++;
        }

    }
    
    if(count>=4)
    {
       result.push(value)
    }
   
}

 console.log("result is ",result);

 //another version 

 let array1 = [1005003, 70102, 90001007, 50050];

let result1 = array1.filter(n => n.toString().split("0").length - 1 >= 4);

console.log(result1);