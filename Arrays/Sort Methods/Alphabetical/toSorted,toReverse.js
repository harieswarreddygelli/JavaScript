// ES2023 added the toSorted() method as a safe way to sort an array without altering the original array.

// The difference between toSorted() and sort() is that the first method creates a new array, keeping the original array unchanged, while the last method alters the original array.

const fruits = ["Banana", "Orange", "Apple", "Mango"];
const sortedFruits = fruits.toSorted();
console.log(sortedFruits); // ["Apple", "Banana", "Mango", "Orange"]

// The toReversed() method reverses the elements in an array without altering the original array.
const fruits1 = ["Banana", "Orange", "Apple", "Mango"];
const reversedFruits = fruits1.toReversed();
console.log(reversedFruits); // ["Mango", "Apple", "Orange", "Banana"]