// fetch() returns a Promise that resolves to a Respons
// fetch() accepts a URL as its first argument and optionally an options object. It returns a promise that resolves to a Response object, which contains information about the response (e.g., status codes,

const apiUrl = 'https://mocki.io/v1/fc2abdb5-4db0-4e5a-8adc-eb760828f690';

fetch(apiUrl) //it returns an promise automatically and resolves to an response object(that is in string format)
         .then(response => { // we pass that response object to .then()
                     console.log(response); //the response is now just an http reuest object(an string) that cannot be accesed like an normal object 
                     if(!response.ok){
                         throw new Error(`there was an ${response.status} while getting data from the server`);
                     }
                     return response.json(); // to make this reponse body as normal object to acces it we need to first convert it into json format using .json()
                
        }).then(data => {
          console.log(data.userId)
        }).catch(error => {
          console.log(error);
        })