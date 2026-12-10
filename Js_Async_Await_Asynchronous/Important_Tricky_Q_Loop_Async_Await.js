//Example 1 : Using for...of with 

function display(number) {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve(number);
        }, 1000);

    });
}
async function execute() {

    const numbers = [10, 20, 30];

    for (const number of numbers) {

        const result = await display(number);

        console.log(result);
    }

    console.log("Completed");
}
execute();
console.log("Outside of the loop Completed");

//Example 2 Using forEach with async callbacks
function display(number) {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve(number);
        }, 1000);

    });
}
async function execute() {

    const numbers = [10, 20, 30];

    numbers.forEach(async number => {

        const result = await display(number);

        console.log(result);

    });

    console.log("Completed");
}

execute();

//The forEach() method does not wait for the Promises returned by its async callbacks.

//Therefore, execution continues to the statement outside the loop.

//Example 3 : Using map with Promise.all()
function display(number) {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve(number);
        }, 1000);

    });
}

async function execute() {

    const numbers = [10, 20, 30];

    const results = await Promise.all(

        numbers.map(number => display(number))

    );

    console.log(results);

    console.log("Completed");
}

execute();

// for...of with await	Waits for each operation sequentially
// forEach() with async callback	Does not wait for callback Promises
// map() with Promise.all()	Initiates operations concurrently and waits for all results