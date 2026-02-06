
function BMICalc(){

   const weight = document.querySelector('#weight').value;
  console.log(weight);

  const height = document.querySelector('#height').value;
  console.log(height);

  const result = weight/(height*height)*703; 

  const BMI = Math.round(result*10)/10; // remove extra bit aftter point keep it 1
  console.log(BMI);

  const textarea = document.querySelector('.result');
  //if it exists it will store in this

   if(textarea){//if textarea stores something it will return true thus removing it for adding new one
     document.querySelector('.result').remove();
   }

  const output = document.createElement('textarea');
    output.className="result";
     output.value = BMI;
    document.querySelector('.bmi-container').appendChild(output);
} 


  