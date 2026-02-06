const arr = [1,2,3]

const val = arr.reduce(function(acc,currval){
console.log(`accumulator:${acc} , current value:${currval}`);
   return acc + currval;
},0);

console.log(val);

//using arrow function

const val1 = arr.reduce((acc,currval) => acc+currval,0);

console.log(val1);

//EX-
shoppingCart = [
  {
    itemName:"ja course",
    price: 2999
  },
  {
    itemName: "java course",
    price: 4999
  },
  {itemName: "fullstack course",
    price: 13999
  }
]

const total = shoppingCart.reduce((acc,item)=>acc+item.price,0);
console.log(total);

//SUMMERY - FILTER NEEDS CONDITION, MAP ALWAYS RETURNED DATA AND OFTEN USED TO MODIFY THE DATA ,REDUCE NEEDS ACUUMULATOR CURRANT VALUE AND AN INITIAL VALUE