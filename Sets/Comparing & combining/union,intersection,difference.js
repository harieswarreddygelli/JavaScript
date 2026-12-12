// Let data Sets be
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

// • union() — Combines both sets into one (without duplicates).javascript
console.log(setA.union(setB)); 
// Output: Set(5) { 1, 2, 3, 4, 5 }

// • intersection() — Keeps only the items that appear in both sets.javascript
console.log(setA.intersection(setB)); 
// Output: Set(1) { 3 }

// • difference() — Keeps items in the first set that are not in the second set.javascript
console.log(setA.difference(setB)); 
// Output: Set(2) { 1, 2 }
console.log(setB.difference(setA));
// Output: Set(2) { 4, 5 }
