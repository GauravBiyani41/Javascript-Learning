let userName="Admin";
let userPassword="AdminPassword";

if(userName==="Admin")
{
    if(userPassword==="AdminPassword")
    {
        console.log("User has logged in successfully through nested if logic");
    }
}

if(userName==="Admin" && userPassword==="AdminPassword")
{
    console.log("User has been logged in successfully through AND logic");
}