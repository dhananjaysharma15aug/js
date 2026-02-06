// console.log(2>1);
// console.log(2>=1);
// console.log(2<1);
// console.log(2==1);
// console.log(2!=1);

// console.log("2">1); //true
// console.log("02">1); // true

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); //true
/* the reason is that an equality check == and comparisons > < >= <= work differently.

as comparisons convert null to a number, treating it as 0 Thats.s why
console.log(null >= 0); is true as null is converted to 0 and then cheks that if 0 >= 0 that is true
AND
console.log(null > 0); is false as null is converted to 0 and then cheks that if 0 > 0 that is false*/

console.log(undefined == 0); //false
console.log(undefined >= 0); //false
console.log(undefined <= 0); //false

//STRICT CHECK === 
console.log("2" == 2); // ture
console.log("2" === 2); // false as it is strict check and it checks the dtat types first


