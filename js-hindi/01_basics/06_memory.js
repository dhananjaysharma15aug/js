/* there are two types of  memories
1.stack -> used by premitive data types*/

let salary = "pacchis lackh";
let income = salary; // imcopme gets copoy of salary and store din stack
console.log(income);// pacchis lackh

income = "tees lackh";
console.log(income); //tees lackh

/*2.heap -> used by non-primitive data types*/

let dev = {
  name: "dhananjay",
  age: 22
};

let seniorDev = dev;

console.log(dev); //{ name: 'dhananjay', age: 22 }

seniorDev.age = 23;

console.log(seniorDev);//{ name: 'dhananjay', age: 23 }
console.log(dev); //{ name: 'dhananjay', age: 23 } <-- notice age changes for bot dev and senior dev as the seniorDev has reffence of dev means theya re poining towords same value or data in the heap memory