const employee = { name: "Gaurav", experience: 5 };

// Object Spread
const updated = { ...employee, department: "QA" };

// Object Rest
const { name, ...remaining } = employee;

console.log(updated);//{ name: 'Gaurav', experience: 5, department: 'QA' }
console.log(remaining);//{ experience: 5 }