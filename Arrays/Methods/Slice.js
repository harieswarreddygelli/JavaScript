// slice(start, end) is a method that returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included).
//  The original array will not be modified.

const fruits = ["apple", "banana", "mango", "orange", "grape"];
const slicedFruits = fruits.slice(1, 4); // Slices from index 1 to index 4 (not included)
console.log(slicedFruits);
console.log(fruits); // Original array remains unchanged