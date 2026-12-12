// Let data Sets be
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

// • difference() — Keeps items in the first set that are not in the second set.javascript
console.log(setA.difference(setB)); 
// Output: Set(2) { 1, 2 }
console.log(setB.difference(setA));
// Output: Set(2) { 4, 5 }


// • symmetricDifference() — Keeps items that are in either set, except the ones they share.javascript
console.log(setA.symmetricDifference(setB)); 
// Output: Set(4) { 1, 2, 4, 5 }
