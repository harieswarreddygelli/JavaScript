const isoDate = new Date("2026-12-06");
const isoWithTime = new Date("2026-12-06T21:44:00+05:30");

// use toISOString() to convert the date to ISO format

console.log(isoDate.toISOString()); // "2026-12-06T00:00:00.000Z"
console.log(isoWithTime.toISOString()); // "2026-12-06T16:14:00.000Z"