const eventDate = new Date("2026-12-06T10:00:00");

// Set the date to a specific year use setFullYear()
eventDate.setFullYear(2027); // Changes year to 2027

// use setMonth() to change the month (0-11)
eventDate.setMonth(0);       // January (0)

// use setDate() to change the day of the month (1-31)
eventDate.setDate(15);       // 15th day of the month

// use setHours(), setMinutes(), and setSeconds() to change the time
eventDate.setHours(18, 30, 0); // 18:30:00

// Display the updated date and time
console.log(eventDate.toString()); // Updated date & time in 2027

// Overflow roll-over example:
const rollOver = new Date("2026-12-30");
rollOver.setDate(rollOver.getDate() + 5); // Dec 30 + 5 days -> Jan 4, 2027
console.log(rollOver.toISOString().slice(0, 10)); // "2027-01-04"