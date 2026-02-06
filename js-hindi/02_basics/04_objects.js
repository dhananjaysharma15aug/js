const tinderUser = new Object(); // Object.create notaion meand this is an singleton object

tinderUser.id = "123abc";
tinderUser.name = "dhananjay";
tinderUser.isLoggedIn = false;

// console.log(tinderUser);

const appUser = {
  email: "email@gmail.com",
  fullName: {
    firstName:"dhananjay",
    lastName: "sharma"
  }
};
console.log(appUser.fullName.firstName); //dhananjay

const obj1 = {1: "a",2: "b"};
const obj2 = {3: "a", 4: "b"};

const obj3 = {obj1, obj2}; // objects off objects
console.log(obj3);

//TO COMBINE ALL THE ELEMENTS OF THE OBJECTS IN ANOTHER OBJECT
//1.
const obj4 = Object.assign({},obj1,obj2);
console.log(obj4);

//2. spread operator
const obj5 = {...obj1,...obj2} //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }
console.log(obj5); //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }


//RELASTED TO ACTUALL WORK IN AN JOB
// HOW TO GET ALL KEYS ANS VALUES OF AN PASSED MAP OF OBJECTS INDIVISUALLY
console.log(Object.keys(tinderUser)); //[ 'id', 'name', 'isLogedIn' ]
console.log(Object.values(tinderUser)); //[ '123abc', 'dhananjay', false ]

//TO CHECK IF THE OBJECT HAS SPECEFIC PROPERTY OR ELEMENT WE USE
// .hasOwnProperty(properyToCheck)

console.log(tinderUser.hasOwnProperty("isLoggedIn")); //true
console.log(tinderUser.hasOwnProperty("isLogged")); //false

//DESTRUCTURING

const course = {
  courseName: "js-in-hindi",
  price: "1000"
};

// FOR IF WE NEED TO USE THE VALUES INSIDE THE OBJECTS MULTIPLE TIMES WE NEED TO WRITE course. FOR EVERY ITEM INSIDE THE OBJECT
console.log(course.courseName);
console.log(course.price);

// TO RESOLVE THIS WE USE DESTRUCTURING OF OBJECTS

//1.
const {courseName} = course;
// now we don't have to write course.courseName every time we need to acces the courseNaem parameter of the course object

console.log(courseName);// here we only use the courseName hence name of te parameter without using course. in front of the parameter to acces it

//2.
const {courseName: Name} = course; //like thos we can give another name to an perameter of an object wich we can just use insted of using using course.courseName in front of the parameter to acces it neither we need to use courseName istead we will use our specified
console.log(Name);

//3. in REACT we use destructuring like this
const navbar = ({company}) => { // javascrip we need to use the word prompt. in from of every element so insted we use destructuring

}

navbar(company = "dhananjay")

console.log(company);