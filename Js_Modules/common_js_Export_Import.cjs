//Common_js
//meaning
//Before ES Modules became widely adopted, Node.js applications commonly used CommonJS.
//for export :===>module.exports
//for import :===> require()

function addition(a,b)
{
    return a+b;
}
function subtraction(a,b)
{
    return a-b;
}
function multiplication(a,b)
{
    return a*b;
}

function division(a,b)
{
    return a/b;
}
module.exports = {addition,subtraction,multiplication,division};
