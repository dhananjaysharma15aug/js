 const accountId = 101; // not chnagable
let accountEmail = "dhananjaysharma15@gmail.com";
var accountPassword = "1234";/*prefer not to use var because of issue in block scope and functional scope*/
let accountState;

accountEmail = "newemail@gmail.com";
accountPassword = "5678";

console.log(accountId)


console.table([accountId,accountEmail,accountPassword,accountState])