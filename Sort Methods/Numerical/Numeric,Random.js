// The Numeric.sort() method sorts an array of numbers in ascending order. By default, it converts the elements to strings and compares their sequences of UTF-16 code unit values, which may lead to unexpected results when sorting numbers.

const numbers = [12, 45, 78, 92, 60];
numbers.sort((a, b) => a - b);
console.log(numbers); // [12, 45, 60, 78, 92]

// The Numeric.random() method generates a random number between 0 (inclusive) and 1 (exclusive). You can use this method to create random numbers within a specific range by multiplying the result by the desired range and adding the minimum value.

const randomNum = Math.random();

// To generate a random number between 1 and 100, you can use the following formula:
const min = 1;
const max = 100;
const randomInRange = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randomInRange); // Random number between 1 and 100
