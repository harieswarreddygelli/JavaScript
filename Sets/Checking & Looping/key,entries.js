// keys() — Does the exact same thing as values() (exists to match how JavaScript Map works).
const letters = new Set(['a', 'b']);
console.log(...letters.keys()); // Output: a b

// entries() — Pairs each item with itself ([value, value]), also designed to match JavaScript Map.

for (const pair of letters.entries()) {
  console.log(pair); 
}
// Output: ['a', 'a']
// Output: ['b', 'b']
