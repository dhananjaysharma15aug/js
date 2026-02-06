/*there are 2 data types based on how the data is stored in the memory

premetive datattypes 

-> these are call by value => means when pssed as a parameter the refference of the original data is not passed instead a copy of this data is given and changes are done in the copy not in the original data

-> 7 : types
string
Number
Boolean
null
undefined
Symbol -> used to make and element unique
BigInt -> scintific or very large values
*/

let name = "dhananjay"; //string
let age = 22; // number int
let num = 2.2; // number float
let isLoggedIn = false;
let state = null;//standalone value it is an object type
let salary;// undefined

const id = Symbol('123');
const anotherId = Symbol('123');
const anotherOneId = '123';
console.log(id === anotherId); // false as the id and anotherId both are used with Symbols that makes them unique even if there values are same

console.log(id === anotherOneId);// false as the id is used with Symbols that makes it unique even if there values are same


/*
non - -primitive (refference type)

these are call by reffence => means when pssed as a parameter the refference of the original data is passed no the a copy of this data is given and changes are done in the  original data

3: types
Array
Objects
Functions
*/

//Arrays

const arr = [1,"2",4.4]; //collection of data can be non - simmilar in js
console.log(arr);

//Objects

let myObj = {
  DevName: "dhananjay",
  Age: 22,
  salary: 2500000
};

console.log(myObj); // prints every element

//printing selective parameters
console.log(myObj.DevName);
console.log(myObj.Age);
console.log(myObj.salary);


const myFunction = function(){
   console.log("inside the function");
}

myFunction(); // function calling

/*
Q. is js dynamucally typed language or statically tyed language
Ans. it is a dynamically typed language
*/