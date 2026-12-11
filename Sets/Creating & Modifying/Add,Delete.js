// set.add() allow to add elements into a set
const a= new Set(['a','b','c']);
console.log(...a) // a b c
// add a element into set
a.add('d');
console.log(...a); // a b c d

// delete  a specific element
a.delete('a');
console.log(...a) // b c d 
