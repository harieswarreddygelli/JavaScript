// forEach() — Runs a function once for every item in the set.
const numbers = new Set([10, 20]);
numbers.forEach(num => console.log(num * 2));
// Output: 20
// Output: 40

// values() — Gives you a list-like iterator of all items so you can loop through them.
const letters = new Set(['a', 'b']);
for (const item of letters.values()) {
  console.log(item); // Output: 'a', then 'b'
}
