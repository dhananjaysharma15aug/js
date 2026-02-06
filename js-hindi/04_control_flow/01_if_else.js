//If statement

if(true){
  console.log(`condition is evalluated to be true`);
}

let bool = true;

//If - Else statement

if(bool){
  console.log(`condition is evalluated to be true`);
}else{
  console.log(`condition evaluated to be false`)
}
//conditions can be evalluated based on some conditional operators -
// <,>,<=,>=,==,!=,===,!==

let age = 22;

if(age<=18){
  console.log("not elligible for driving licence not old enough");
}else if(age>80){
  console.log("not elligible for driving licence old");
}else{
  console.log("elligible for driving licence ");
}

//SHORT HAND NOTAION

const balance = 1000;
if(balance > 500) console.log()

if(balance > 500) console.log("payment recieved"), console.log("bill generated");  

//conditions can be evalluated based on some logical operators -
//&&,||,!

let user = {
  loggedIn: true,
  balance: 100
}

let user1 = {
  loggedIn: true,
  balance: 100,
  vip: true
}

//DESTRUCTING
const {loggedIn} = (user);
const {balance:bal} = (user);

// &&

if (loggedIn && bal>=500){
    console.log(`item can be purchased`);
}else if(loggedIn && bal<500) {
    console.log(`item can not be purchased`);
}else{
  console.log(`please log in first`);
}

// ||

if (user1.loggedIn && user1.balance>=500 || user1.vip){
    console.log(`item can be purchased`);
}else if(user1.loggedIn && user1.balance<500 ) {
    console.log(`item can not be purchased`);
}else{
  console.log(`please log in first`);
}
