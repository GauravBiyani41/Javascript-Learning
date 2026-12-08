//Generation of the custom errors
//using the throw keyword
//Generating our own errors
// Until now, JavaScript generated errors automatically.

// However, sometimes we need to intentionally generate an error when a business
//  requirement or validation condition is not satisfied.

// For this purpose, JavaScript provides the throw keyword.


//syntax
//throw new Error("message");

try{
    throw new Error("Error has been occured ");
}
catch(error)
{
    console.log("error name is ",error.name);
    console.log("error message is ",error.message);
}



//other example

function ageValidation(age)
{
    if(age<18)
    {
        throw new Error("Not eligible for further process");
    }

    return "eligibility";
}

try{
    ageValiation(15);

}
catch(Error)
{
    console.log(Error.message);
    console.log(Error.name);
}
console.log("End of the programme");

//tricky questions

try {
    console.log(10 / 0);

    console.log(0 / 0);
}
catch (error) {
    console.log("Error occurred");
}
finally {
    console.log("Completed");
}