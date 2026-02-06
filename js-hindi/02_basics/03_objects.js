// declaring objects 
/// two methods 1.literal notation
                // 2.constructor -> makes singleton object
 
//1. through objecct literels
const obj = { //stores the elements in key value pair
  name:"dhananjay",
  age:22,
  loction: "agra",
  isLoggedIn:false,
  lastLoginDays:  ["Monday","Tuesday","Wednesday","Thurday","Friday"]
};

//2. through constructor
Object.create;

//Ways to acces an object
//1. dot noation
console.log(obj.name); //dhananjay

//2. bracket notation
console.log(obj["name"]); //dhananjay

//MODIFYING VALUES OF OBJECTS ELEMENTS
obj.name = "dhananjay sharma";
console.log(obj.name); //dhananjay sharma

//PREVENTING MODIFICATION OF THE ELEMETS IN THE OBJECT
//Object.freeze(objecName);

// Object.freeze(obj);
obj.name = "dhananjay";
console.log(obj.name); //dhananjay sharma

//FUNTIONS
//declaring functions

obj.greet = function(){
  console.log(`hello ${obj.name} how are you`);
  console.log(`hello ${this.name} how are you`); // if using an existing element in a n object we can use this keyword

}

//calling
obj.greet();