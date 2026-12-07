// The Array() constructor creates a new array using the new keyword.
//  Passing a single number creates an empty array with that many slots (length), while passing two or more values (or a non-number) fills the array with those items.

// Syntax for creating an array using the Array constructor
// const  new Array(item1, item2, ...);
// or new Array(length)

// Single number argument creates an array with 3 empty slots (not [3])
const emptySlots = new Array(3);
console.log(emptySlots.length); // 3
console.log(emptySlots[0]); // undefined

// Multiple arguments populate the array directly with those values
const scores = new Array(10, 20, 30);
console.log(scores); // [10, 20, 30]

// Tip: Array literals ([...]) are usually preferred over new Array() to avoid single-number surprises