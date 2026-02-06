// Numbers

const score = 400;
const balance = new Number(100); //this makes key value pair like     ->     [Number: 100]
//      key    value


// console.log(score);
// console.log(balance);
// console.log(typeof Number());
// console.log(typeof Number);


// it becomes an object providing various inbuit method and functionalities
console.log(typeof balance);
//ex-

//1.toString()
console.log(balance.toString());
console.log(typeof balance.toString());
console.log(balance.toString().length);

//2. toFixed()
console.log(balance.toFixed(2)); // it limits the precision value of an number upto only given  number of decimel like ther is only 2 zeroes after 100

//3. to LocaleString -> returns a language-sensitive string representation of an object (such as a Number, Date, BigInt, or Array)
let hundreds = 1000000;
console.log(hundreds.toLocaleString()); //10,00,000
console.log(hundreds.toLocaleString('en-US')); //1,000,000


//++++++++++++++++++++++++++  Maths  +++++++++++++++++++++++++++++++
//provids various inbuit method and functionalities elated to mahematics

console.log(Math);

//ex-

//1.MAth.abs(); -> make negetive vlue positiive not visa-versa
console.log(Math.abs(-4));

//2. Math.round();
console.log(Math.round(4.6)); // deault it chooses celing (heighest) value if current exeeds .5 mark and floor (lowest) value if it is <= .5

console.log(Math.ceil(4.2))//5 -> always rounds to next heihest value

console.log(Math.floor(4.9));//4 -> always round to previous lowest value

//3.Math.min() -> returns lowest value amonst given vlaues
let arr = [1,2,3,4,5];
console.log(arr);
console.log(Math.min(2,3,5,6,7)); //2
console.log(Math.min(arr)); //Nan

//4.Math.max() -> returns heighest value amonst given vlaues
console.log(Math.max(2,3,5,6,7)); //7
console.log(Math.min(arr)); //Nan

//4. Math.random(); -> always returns value beteween 0 - 1
console.log(Math.random());

// to get values between 1 - 10
console.log(Math.min(arr)); //2
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1); // to keep under 10 and rounding it to integers






