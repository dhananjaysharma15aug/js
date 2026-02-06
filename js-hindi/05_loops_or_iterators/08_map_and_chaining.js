const arr=[1,2,3,4,5,6,7,8,9,10];

// use of map() is data transformation. It is ideal when you want to take an array of items and apply a function to each item to get a new array of the same length with the transformed data. 

//ex-
const newArr = arr.map((item) => item + 10);
console.log(newArr);
//[11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

const newArr1 = arr // this os called CHAINING
           // result of the chain is passed to the next chain
           .map((item)=> item * 10)
           //result - [10, 20, 30 ,40, 50, 60,70, 80, 90 ,100]
           .map((item)=> item + 1)
           //result - [11, 21 ,31, 41, 51, 61, 71, 81, 91, 101]
           .filter((item)=> item>50)
           //result - [51, 61, 71, 81, 91, 101]


console.log(newArr1);//result - [51, 61, 71, 81, 91, 101]
