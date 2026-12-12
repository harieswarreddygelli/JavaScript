// Let data Sets be
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

// • union() — Combines both sets into one (without duplicates).javascript
console.log(setA.union(setB)); 
// Output: Set(5) { 1, 2, 3, 4, 5 }

// • intersection() — Keeps only the items that appear in both sets.javascript
console.log(setA.intersection(setB)); 
// Output: Set(1) { 3 }

