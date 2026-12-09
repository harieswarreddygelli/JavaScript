// the array.find() method returns the value of the first element in the array that satisfies the provided testing function.
//  If no values satisfy the testing function, undefined is returned.

const scores = [12, 45, 78, 92, 60];
// Returns the first score greater than 50
const firstHighScore = scores.find(score => score > 50);
console.log(firstHighScore); // 78


// the array.findIndex() method returns the index of the first element in the array that satisfies the provided testing function.
//  If no elements satisfy the testing function, -1 is returned.
const scores1 = [12, 45, 78, 92];
// Returns the index of the first score greater than 50
const firstHighIndex = scores1.findIndex(score => score > 50);
console.log(firstHighIndex); // 2

// the array.findLast() method returns the value of the last element in the array that satisfies the provided testing function.
//  If no values satisfy the testing function, undefined is returned.
const scores2 = [12, 45, 78, 92, 60];
// Scans from right to left and returns the last score greater than 50
const lastHighScore = scores2.findLast(score => score > 50);
console.log(lastHighScore); // 60

// the array.findLastIndex() method returns the index of the last element in the array that satisfies the provided testing function.
//  If no elements satisfy the testing function, -1 is returned.
const scores3 = [12, 45, 78, 92];   
// Scans from right to left and returns the index of the last score greater than 50
const lastHighIndex = scores3.findLastIndex(score => score > 50);
console.log(lastHighIndex); // 3    