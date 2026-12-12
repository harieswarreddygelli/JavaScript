// Let data Sets be
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

// • isSubsetOf() — Checks if all items of the first set exist inside the second set.javascript
const smallSet = new Set([1, 2]);
console.log(smallSet.isSubsetOf(setA)); // Output: true

// • isSupersetOf() — Checks if the first set contains all items of the second set.javascript
const smallSet1 = new Set([1, 2]);
console.log(setA.isSupersetOf(smallSet1)); // Output: true

// • isDisjointFrom() — Checks if two sets have zero items in common.javascript
const setC = new Set([8, 9]);
console.log(setA.isDisjointFrom(setC)); // Output: true (no shared numbers)
console.log(setA.isDisjointFrom(setB)); // Output: false (they share 3)