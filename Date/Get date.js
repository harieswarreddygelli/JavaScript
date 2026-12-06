const d = new Date(2026, 11, 6, 21, 44, 30); // Dec 6, 2026, 21:44:30 (local)

// if the month is less than 0 , it will be wrapped around to the previous year (e.g., -1 becomes Dec of the previous year)
// if the month is greater than 11, it will be wrapped around to the next year (e.g., 12 becomes Jan of the next year)

// Note: if any more or less than requried is present it will be wrapped around to the next or previous month or year accordingly. For example, if the day is 32, it will be wrapped around to the next month (e.g., Jan 32 becomes Feb 1). If the day is -1, it will be wrapped around to the previous month (e.g., Jan -1 becomes Dec 31 of the previous year).

// getFullYear() gives the year (4 digits)
console.log(d.getFullYear()); // 2026 (4-digit year)

// getMonth() gives the month (0-11)
console.log(d.getMonth());    // 11   (0 = Jan ... 11 = Dec)

// getDate() gives the day of the month (1-31)
console.log(d.getDate());     // 6    (day of month: 1–31)

// getDay() gives the day of the week (0-6)
console.log(d.getDay());      // 0    (day of week: 0 = Sun ... 6 = Sat)

// getHours(), getMinutes(), getSeconds() give the time components
console.log(d.getHours());    // 21   (0–23)
console.log(d.getMinutes());  // 44   (0–59)
console.log(d.getSeconds());  // 30   (0–59)

// getTime() gives the number of milliseconds since Jan 1, 1970 00:00:00 UTC
console.log(d.getTime());     // ms since Jan 1, 1970 00:00:00 UTC