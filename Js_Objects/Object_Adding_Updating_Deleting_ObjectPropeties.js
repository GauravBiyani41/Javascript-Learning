//Objects are mutable, which means their properties can generally be added, updated
//  and removed.

const employee = {
    name: "Gaurav",
    experience: 5
};

employee["age"]=29;
employee["isActive"]=true;
employee.department="QA";
console.log("employee details ",employee);

employee.name="Saurav";
employee['department']="QC";
console.log("Updated employee details is now",employee);

delete employee.age;
console.log("Updated employee details is now",employee);
console.log("accessing age of the employee now ",employee.age);