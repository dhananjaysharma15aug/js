// Nullish Coalescing Operator (??): used specfically for null,undefined inputs

//lets say the input is coming from the outside of the current environmet it could be null or undefined to handle those type of situations we use nullish coalescing operator

let value;
let value1;
let value2;
let value3;

value = 5 ?? 10; //choses first value by default else the valye other than null and undefined
console.log(value); //5 

value1 = null ?? 10;
console.log(value1); //10 

value2 = undefined ?? 15;
console.log(value2); //15 

value3 = undefined ?? null;
console.log(value3); //null

//TERNARY OPERATOR

// condition ? true:false;

const age = 22;
age>=18 ? console.log("age is grater then or equal to 18") : console.log("age is smaller then 18");