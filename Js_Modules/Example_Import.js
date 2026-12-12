import {add, subtract, multiplication, division} from "./Example_ExportCalculator.js";
console.log(add(10,20));
console.log(subtract(20,10));
console.log(multiplication(10,20));
console.log(division(20,10));

import Login from "./Default_Export.js";

const obj = new Login();
obj.login();
