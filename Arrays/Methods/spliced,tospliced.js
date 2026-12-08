// array.splice() method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.
const fruits = ["apple", "banana", "mango", "orange", "grape"];
console.log(fruits); // ["apple", "banana", "mango", "orange", "grape"]
// Remove 2 elements starting from index 1
// array.splice(startIndex, deleteCount, item1, item2, ...)
const removedFruits = fruits.splice(1, 2);
console.log(removedFruits); // ["banana", "mango"]
console.log(fruits); // ["apple", "orange", "grape"]

//array.toSpliced() method returns a new array with the specified elements removed or replaced, without modifying the original array.
const fruits2 = ["apple", "banana", "mango", "orange", "grape"];
console.log(fruits2); // ["apple", "banana", "mango", "orange", "grape"]
// Remove 2 elements starting from index 1
// array.toSpliced(startIndex, deleteCount, item1, item2, ...)
const newFruits = fruits2.toSpliced(1, 2);
console.log(newFruits); // ["apple", "orange", "grape"]
console.log(fruits2); // ["apple", "banana", "mango", "orange", "grape"] (original array remains unchanged)