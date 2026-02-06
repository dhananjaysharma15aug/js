//FOR EACH DOSN'T ALLOW OPERATION ON THE ITEMS DURING THE ITERATION NEITHER IT RETURNES ANYTHING SO FOR THAT WE USE FILTERS

const arr = [1,2,3,4,5,6,7,8,9,10];
const arr1 = [];
//example for using operations in forEach loop
arr.forEach((i)=>{
  if(i<=10){
    arr1.push(i);
  }
}) 

console.log(arr1);

//FILTER IT IS SIMMILAR TO THE forEach LOOP BUT ON TOP OF THAT IT ALLOWS SOME OPERATIONS ON THE INDIVISUAL ITEMS IN THE ARRAY and IT RETURNED THE VALUE GENRATED BY THOSE OPERATIONS
//ex1-
arr.filter((i) => {
  console.log(i);
})

//ex2-
const val = arr.filter((i) => i <= 10);
  console.log(val);

