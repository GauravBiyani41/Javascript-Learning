const employee = {
    name: "Gaurav",
    experience: 5,

    address: {
        city: "Pune",
        state: "Maharashtra",
        country: "India"
    }
};

console.log(employee.address.city);
console.log(employee.address.state);
console.log(employee.address.country);

console.log(employee["address"]);
console.log(employee["address"]["city"]);
console.log(employee["address"]["country"]);

//using both approaches
console.log(employee.address["city"]);
console.log(employee["address"].country);

delete employee.address["city"];
console.log(employee.address.city);
console.log(employee["address"].city);


const employee1 = {
    name: "Gaurav",
    experience: 5,

    skills: [
        "Java",
        "Selenium",
        "JavaScript",
        "Playwright"
    ]
};

console.log(employee1.skills);
console.log(employee1.skills[0]);
console.log(employee1.skills[3]);
console.log(employee1.skills.length);

employee1.skills.push("Jenkins");

console.log(employee1.skills);

console.log(employee1.skills.includes("Selenium"));