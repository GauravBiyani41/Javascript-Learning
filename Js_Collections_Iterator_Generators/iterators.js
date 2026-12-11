//Iterators
//Meaning
//An Iterator is an object that provides a mechanism to access the elements of a 
// collection one at a time.

// It uses the next() method to retrieve the next element and maintains its current 
// iteration position.

// In simple words, instead of accessing all elements together, an Iterator allows us 
// to retrieve them individually whenever required.

let array = [10,20,30,40,50];
let iterator =array.values();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

// //Property	Meaning
// next()	Retrieves the next iteration result
// value	Contains the retrieved value
// done	Indicates whether iteration has completed
// done: false	An element has been produced
// done: true	Iteration has completed

let a =[10,20,30,40];
let iterators = a.values();
console.log(iterators.next().value);
console.log(iterators.next().value);
console.log(iterators.next().value);
console.log(iterators.next().value);

//important tricky question

let array1 = [10, 20, 30];

let iterator1 = array1.values();

console.log(iterator1.next().value);//10
console.log(iterator1.next().done);//false
console.log(iterator1.next().value);//30

//Difference between iterable and iterator
//Iterable
// An Iterable is an object that provides a mechanism through which its elements can be
//  iterated.

// Examples include Arrays, Strings, Sets and Maps.
// Iterator
// An Iterator is an object that retrieves elements sequentially using the next() 
// method.

//methods values():==>values() — Retrieve Array values
//keys() method
let array2 = [10, 20, 30];

let iterator2 = array2.keys();

console.log(iterator2.next());
console.log(iterator2.next());
console.log(iterator2.next());

let iterator3 = array2.entries();
console.log(iterator3.next());
console.log(iterator3.next());
console.log(iterator3.next());
console.log(iterator3.next());


//set iterator:===>
let set = new Set([10, 20, 30, 10]);

let iterator4 = set.values();

console.log(iterator4.next());
console.log(iterator4.next());
console.log(iterator4.next());
console.log(iterator4.next());

//Map iterator:+==>
let employee = new Map([
    ["name", "Gaurav"],
    ["department", "QA"],
    ["experience", 5]
]);

let iterator5 = employee.entries();

console.log(iterator5.next());
console.log(iterator5.next());
console.log(iterator5.next());

//iterator 