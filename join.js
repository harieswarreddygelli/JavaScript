// join(separator) is a method that joins all elements of an array into a string and returns this string. 
// The separator specifies a string to separate each pair of adjacent elements of the array. 
// If omitted, the array elements are separated with a comma by default.

const fruits = ["apple", "banana", "mango"];
// Join all elements of the array into a string with a comma separator
const joinedFruits = fruits.join(", "); // note: can also use other separators like space, hyphen, etc.
console.log(joinedFruits); // "apple, banana, mango"