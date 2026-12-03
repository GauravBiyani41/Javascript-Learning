let statusCode = 199;

switch(statusCode)
{
    case 201:
    case 202: 
    case 203:
    console.log("Successful execution of the conditions");
    break;

    case 400:
    case 401:
    case 403:
    case 404 :
    console.log("client side error issue");
    break;

    case 500:
    case 501:
    case 502:
    case 503:
    console.log("server side issue ");
    break;

    default :
    console.log("no issue is been observed");
}