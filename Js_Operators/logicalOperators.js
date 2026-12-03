let paymentCard=true;
let paymentUpi =true;
console.log(paymentCard && paymentUpi);
console.log(paymentCard || paymentUpi);

let age=19;
let drivingLicense=true;
console.log(age>18 || drivingLicense);
console.log(age>=18 && drivingLicense);

let value =100;
let balance=200;
console.log("Logical OR operation",value||balance);
console.log("Logical And Operation",value && balance);

console.log("Logical OR on multiple operands result ",10||20||null||0||undefined);
console.log("Logical AND on multiple operands result ",10&&20&&null&&0&&undefined);


console.log("Logical OR on multiple operands result ",undefined||0||null||1||NaN);
console.log("Logical AND on multiple operands result ",10 && 20 && 1 && null && undefined);

console.log("Logical OR operations",[] || "Default");
console.log("Logical And operations",[] && "Default");