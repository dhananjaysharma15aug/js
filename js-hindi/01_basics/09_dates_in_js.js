let myDate = new Date();
console.log(myDate); // 2026-01-19T17:52:54.169Z
console.log(myDate.toString()); //Mon Jan 19 2026 23:22:54 GMT+0530 (India Standard Time)
console.log(myDate.toDateString()); //Mon Jan 19 2026
console.log(myDate.toLocaleDateString()); //19/1/2026
console.log(myDate.toJSON()); //2026-01-19T17:55:01.082Z

console.log(typeof myDate); //object


//METHODS TO FECTH SPECEFIC INFORMATION FROM THE DATE OBJECT

console.log(myDate.getDate());
console.log(myDate.getDay()); //1 -> monday
console.log(myDate.getFullYear());
console.log(myDate.getHours()); // 23 -> 23:44



//CUSTOM DATE
let myCustomDate = new Date(2026,0,23);
console.log(myCustomDate.toString()); // Fri Jan 23 2026 00:00:00 GMT+0530 (India Standard Time) 
//NOTE - months starts from 0 in js date

let myCustomDate1 = new Date("2026-01-23");
console.log(myCustomDate1.toLocaleString()); // 23/1/2026, 5:30:00 am

let myCustomDate2 = new Date("01-23-2026");
console.log(myCustomDate2.toLocaleString()); // 23/1/2026, 12:00:00 am

let currentTime = Date.now(); // returns a numeric timestamp (an integer or floating-point number) representing the current time in milliseconds.
console.log(currentTime); //1768846063984


