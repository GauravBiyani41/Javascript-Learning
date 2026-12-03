/*let correctPassword="Password"
let password = prompt("Enter the password")
while(password !=correctPassword)
{

    password = prompt("enter password");
}*/

let maxAttempt=5;
let successfulAttempt=false;
let attempt=0;

while(!successfulAttempt && attempt<maxAttempt)
{
    attempt++;

    console.log("attempt is ",attempt);

    if(attempt===3)
    {
        successfulAttempt=true
    }
}

console.log("access granted");