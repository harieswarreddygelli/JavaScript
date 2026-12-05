// Destructuring means unpacking values from arrays or properties from objects into distinct variables. The spread operator allows an iterable such as an array or string to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected, or an object expression to be expanded in places where zero or more key-value pairs (for object literals) are expected.

// Example of destructuring an object:

const backpack = { laptop: "MacBook", charger: true };
console.log(backpack.laptop); // MacBook
const { laptop, charger: hasCharger, bottle = false } = backpack;
console.log(laptop); // MacBook
console.log(hasCharger); // true
console.log(bottle); // false
console.log(backpack); // { laptop: 'MacBook', charger: true }

// Spread means to expand an iterable into individual elements. It can be used to create a new array or object by copying the elements of an existing one.
// Example of using the spread operator with an object:

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // [1, 2, 3, 4, 5]

// Can be used to overwrite existing properties or add new ones.
// Example of using the spread operator with an object:
const defaults = { theme: "light", sound: "on" };
const custom = { ...defaults, theme: "dark" };
console.log(custom); // { theme: 'dark', sound: 'on' }
