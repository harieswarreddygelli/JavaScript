// array.delete() method removes the element at the specified index and returns true if the element was successfully deleted, otherwise it returns false.
const fruits = ["apple", "banana", "mango"];
console.log(fruits);   // ["apple", "banana", "mango"]
// delete array[index]
const isDeleted = fruits.delete(1);
console.log(isDeleted); // true
console.log(fruits);   // ["apple", "mango"]

// array.concat() method is used to merge two or more arrays. This method does not change the existing arrays, but instead returns a new array.
const fruits1 = ["apple", "banana"];
const fruits2 = ["mango", "orange"];
// array1.concat(array2, ...)
const combinedFruits = fruits1.concat(fruits2);
console.log(combinedFruits); // ["apple", "banana", "mango", "orange"]


// array.copyWithin() method copies a sequence of array elements within the array to the position starting at target index. This method does not change the length of the array.
// array.copyWithin(targetIndex, startIndex, endIndex)
const letters = ["A", "B", "C", "D", "E"];
// Copies from index 0 up to 2 ("A", "B") and overwrites starting at index 3
letters.copyWithin(3, 0, 2);
console.log(letters); // ["A", "B", "C", "A", "B"]

// array.flat() method creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.
const nestedArray = [1, 2, [3, 4, [5, 6]]];
// Flattens the array to a depth of 1
const flatArray1 = nestedArray.flat(1);
console.log(flatArray1); // [1, 2, 3, 4, [5, 6]]

const nested = [1, [2, 3], [4, [5]]];
// Default depth is 1: flattens one level deep
console.log(nested.flat());    // [1, 2, 3, 4, [5]]
// Flattens all nested levels
console.log(nested.flat(2));   // [1, 2, 3, 4, 5]