const user = {
  username: "dhananjay sharma",
  age: 22,
  greed: function(){
    console.log(`hello ${this.username} how are you`); // this is used to reffer the current context onnly for ibject dosent works for functions
  }
}
  user.greet();
  user.username = "sam";
  user.greet();

  //TYPES OF DECLARING FUNCTIONS IN JS
  //1.
  function func(){

  }
  //2.
  const func1 = function(){

  }


  //3.ARROW FUNCTION

  const add = (num1,num2) => {
     return num1+num2;
    }


    //-> implicit return arrow function

    const Add = (num1,num2) => (num1+num2); // writing it in parentheses dosn't require return statememnt 
    //it is usefull whilel returning aan object ex -
    const returnObject = () => ({usernaame:"dhananjay"});

    //4. 
    ()=>{}
    /*The () => {} syntax in JavaScript is an arrow function expression. It is a concise way to write an anonymous function, introduced in ECMAScript 2015 (ES6). Here's a breakdown of the syntax:
    (): Represents the function's parameters. In this specific case, there are no parameters. If you had parameters (e.g., (a, b)), they would go inside the parentheses.

    =>: Known as the "fat arrow" notation, it separates the parameters from the function body.
    
     {}: Encloses the function's statements. In this specific case, the body is empty, meaning the function does nothing when called. */

