// The Break Statement
// The break statement "jumps out" of loops and switches.

// The break statement terminates the execution of a loop or a switch statement.

let i = 1;
let found = null;

while (i <= 20) {
  if (i % 7 === 0) {
    found = i;
    break; // Exit the loop immediately
  }
  i++;
}

console.log(found); // Output: 7