// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     //  let error = true;
//     let error = false;

//     if (!error) {
//       resolve({ username: 'dhananjay', email: 'dhananjay@gmail.com' });
//     } else {
//       reject('ERROR: promise rejected');
//     }
//   },1000)
// });

// async function consumePromise(){
//   try{
//     const response = await promise;
//     console.log(response);
//   }catch(error){
//     console.log(`there was an ${error} while getting data from the server`);
//   }
// }

// consumePromise();

//FETCH USING asynce and await

const apiUrl = 'https://mocki.io/v1/fc2abdb5-4db0-4e5a-8adc-eb760828f690';

// async function getResponse(){

// }

const getResponse = async () => {

  try{
      const response = await fetch(apiUrl);

      if(response.ok){
      console.log(response); //response is now is in string format

      //we do reponse.json() to convert it in object
      const data = await response.json(); // now this convertion form response string to object also takes time so we have to also use await in front of it
      console.log(data);
      console.log(data.userId);
      }
      else{
        throw new Error(`there was an ${response.status} while getting data from the server`);
      }
  }catch(error){
       console.log(error);
  }
} 

getResponse();