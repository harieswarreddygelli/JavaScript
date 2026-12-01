let i = 0;
let odds = "";

while (i < 6) {
  i++;

  if (i % 2 === 0) {
    continue; // Skip even numbers
  }

  odds += `${i} `;
}

console.log(odds); // Output: "1 3 5 "