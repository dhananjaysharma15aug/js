//functions are simple way to encapsulate the lines of code into an single element

// declariing fucnction
function sayHello(){
console.log("h");
console.log("e");
console.log("l");
console.log("l");
console.log("o");
};

sayHello(); //calling function

//PARAMERTERIZED FUNCTION -> function to add two numbers
function addTwoNumbers(num1,num2){
console.log(num1+num2);
};

addTwoNumbers(3,5);//8

function addTwoNumbersreturning(num1,num2){
const result = num1+num2;
return result;
};


console.log(addTwoNumbersreturning(3,5));//8

//unlike java if the functin is called and the required argument are not passed it will get invoked istead of throwing an erroe

console.log((addTwoNumbersreturning()));// NaN

//FUNCTIONN WITH DAFAULT VALUES
function addTwoNumbers1(num1=0, num2=0){
   return result = num1+num2;
};

console.log(addTwoNumbers1()); //0
console.log(addTwoNumbers1(2,5)); //7

//REST OPERATOR
function calculateCartPrice(...num1){ // this will take any numbers of values given as an argumment and returned as an array 
  return num1;
}
console.log(calculateCartPrice(2,4,6,8));

//REST OPERAOR ON FUCNTINOS WITH NORMAL VALUES
function calculateCartPrice1(value1,value2,...num1){ //first two values given as an arguments will be returned as an array 
  return num1;
}

console.log(calculateCartPrice1(2,4,6,8));//6,8

//PASSING AMD ACCESING OBJECTS IN FUNCTION

const product = {
   productNAme:"pName",
 price:"500rs"
}

function HandleOject(anyObject){
console.log(`product name is ${product.productNAme} and price is ${product.price}`)
}

HandleOject(product);

//AFTER DESTRUCTURING

const {productNAme} = product;
const {price} = product; 

function HandleDestructuredOject(anyObject){
console.log(`product name is ${productNAme} and price is ${price}`)
}

HandleOject(product);
