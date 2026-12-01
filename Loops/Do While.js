// Syntax
// do {
//   // code block to be executed
// }
// while (condition);

let count = 3;
let message = "";

do {
  message += `${count}... `;
  count--;
} while (count > 0);

message += "Liftoff!";
console.log(message);
// Output: "3... 2... 1... Liftoff!"