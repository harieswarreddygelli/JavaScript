// array.shift() method removes the first element from an array and returns that removed element.   
// This method changes the length of the array.
const fruits = ["apple", "banana", "mango"];
console.log(fruits); // ["apple", "banana", "mango"]
const removedFruit = fruits.shift();
console.log(removedFruit); // "apple"
console.log(fruits); // ["banana", "mango"]

// array.unshift() method adds one or more elements to the beginning of an array and returns the new length of the array.
const fruits2 = ["banana", "mango"];
console.log(fruits2); // ["banana", "mango"]
const newLength = fruits2.unshift("apple");
console.log(newLength); // 3
console.log(fruits2); // ["apple", "banana", "mango"]