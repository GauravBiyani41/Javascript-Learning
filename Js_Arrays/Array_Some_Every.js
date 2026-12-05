const numbers = [10, 20, 30, 40, 50];

const result = numbers.some(n => n > 25);

console.log(result);

//The some() method checks whether at least one element satisfies a given condition.\

const numbers1 = [10, 20, 30, 40, 50];

console.log(numbers1.every(n => n > 5));

console.log(numbers1.every(n => n > 25));

//The every() method checks whether all elements satisfy a given condition.