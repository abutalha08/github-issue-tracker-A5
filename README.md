1️⃣ var, let, and const

var – old style, function-scoped, can be redeclared and updated.

let – modern, block-scoped, can be updated but cannot be redeclared in the same block.

const – block-scoped, cannot be updated or redeclared. Use for values that never change.

2️⃣ Spread Operator ...

... is used to expand arrays or objects into individual elements.

Array:

let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]

Object:

let obj1 = { a: 1 };
let obj2 = { ...obj1, b: 2 }; // { a: 1, b: 2 }


3️⃣ map(), filter(), forEach()

map() – makes a new array by changing each element.

filter() – makes a new array with only elements that meet a condition.

forEach() – loops through items, does not return anything.

let numbers = [1, 2, 3, 4];
numbers.map(n => n*2);       // [2, 4, 6, 8]
numbers.filter(n => n%2==0); // [2, 4]
numbers.forEach(n => console.log(n)); // 1 2 3 4


4️⃣ Arrow Function

A shorter and simpler way to write functions.

No need for function keyword. Works well for small functions and callbacks.

const add = (a, b) => a + b;


5️⃣ Template Literals

Strings that let you insert variables or expressions easily using backticks ` and ${}.

Makes dynamic strings cleaner than using +.

let name = "Talha";
console.log(`Hello ${name}, welcome!`);