// array.indexOf(item, startIndex) method returns the first index at which a given element can be found in the array, or -1 if it is not present. The search starts at startIndex (optional) and goes to the end of the array.
const fruits = ["Apple", "Banana", "Cherry", "Banana"];
// Finds the first occurrence of "Banana" starting from index 0
console.log(fruits.indexOf("Banana"));    // 1
// Starts searching at index 2, so it skips the first "Banana"
console.log(fruits.indexOf("Banana", 2)); // 3
console.log(fruits.indexOf("Mango"));     // -1 (not found)



// array.lastIndexOf(item, startIndex) is similar to indexOf(), but it searches the array backwards, starting at startIndex (optional) and going to the beginning of the array. It returns the last index at which a given element can be found in the array, or -1 if it is not present.
const fruits1 = ["Apple", "Banana", "Cherry", "Banana"];
// Scans backward from the end and finds the last "Banana"
console.log(fruits1.lastIndexOf("Banana")); // 3
console.log(fruits1.lastIndexOf("Mango"));  // -1 (not found)