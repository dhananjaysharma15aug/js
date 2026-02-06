//IMMIDIATLY INVOLED FUNCYION EXPRESSION

//althought we can call the function immidiatly like this after it's declafation but ot is prone to pollution from the global scope
function func1(){
  console.log(`func1 is invoked`);
};
func1();

//or as an arrownfunction
const func = () => {
 console.log(`func is invoked`);
};
func();

//to prevent a functions local dcope from the pollution of the global scope we use iife

//this is called named iife

(function func2(){
  console.log(`func2 is invoked`);
}()); //this immidiatly invoked the function
//  ^this ; is nessecery in iffe funcrion declaration to termilate the incoked function before excecution of code below

//iife with attribute amd parameters
(function func0(value){
  console.log(`func0 is invoked with value ${value}`);
}(`five`)); 

//we can also write it in the form of arrow funcrion
(()=>{
  console.log(`anonymous function is invoked`)
})();

//with arguments and parameters
((value) => {
  console.log(`anonymous function is invoked with value ${value}`);
})(`five`);

