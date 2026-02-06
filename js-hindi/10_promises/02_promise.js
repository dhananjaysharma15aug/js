const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    //  let error = true;
    let error = false;

    if (!error) {
      resolve({ username: 'dhananjay', email: 'dhananjay@gmail.com' });
    } else {
      reject('ERROR: promise rejected');
    }
  },1000)
});

promise.then((Obj)=>{
   const response = Obj
   return response;
  }).then((response)=>{
    console.log(response)
  }).catch((error)=>{
    console.log(`there was an ${error} while getting data from the server`)
  })


// FETCH

  // fetch() returns a Promise that resolves to a Respons
// fetch() accepts a URL as its first argument and optionally an options object. It returns a promise that resolves to a Response object, which contains information about the response (e.g., status codes,

const apiUrl = 'https://mocki.io/v1/fc2abdb5-4db0-4e5a-8adc-eb760828f690';

fetch(apiUrl) //it returns an promise automatically and resolves to an response object
         .then(response => { // we pass that response object to .then()
                     console.log(response); //the response is now jsut an http reuest object that cannot be accesed like an normal object 
                     if(!response.ok){
                         throw new Error(`there was an ${response.status} while getting data from the server`);
                     }
                     return response.json(); // to make this reponse body as normal object to acces it we need to first convert it into json format using .json()
                
        }).then(data => {
          console.log(data.userId)
        }).catch(error => {
          console.log(error);
        })