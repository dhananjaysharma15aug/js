const arr = ["zero", "one", "three", "four", "five"];

//uses callback function with no name
arr.forEach(function (i) {
  console.log(i);
});

// can also be implemented using arrow function
arr.forEach((i) => {
  console.log(i);
})

// another way

const printMe = (i) => {
  console.log(i);
}

// insted of declaring new function on point every time like 

// function(i){
//   console.log(i);
// }

// we just declare it once and pass it to the forEach loop body where it asks for an function

arr.forEach(printMe);//NOTE we pass reffernce of the function not call it like pritMe()

//JOB SPECEFIC POINT
// how to acces objects udner arrays using forEach loops ex-

const techStack = [
  {
    language: "java",
    framework: "springBoot"
  },

  {
    language: "javaScipt",
    framework: "React"
  },
  {
    language: "CSS",
    framework: "TailWindCSS"
  },
  {
    language: "python",
    framework: "django"
  }
]

techStack.forEach((item)=>{
  console.log(`language - ${item.language} : framwork - ${item.framework}`);
  
  console.log(item);
}) //heree items is acting as an items in array wich is an object altogether so we can acces the items inside the object using . with item