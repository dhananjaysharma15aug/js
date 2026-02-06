// ==========================
// CREATING PROMISE 1
// ==========================

// A Promise takes a callback function with two parameters → resolve & reject
const promise1 = new Promise((resolve, reject) => {

  console.log('inside promise 1'); 
  // ✅ Executes immediately when promise is created
  // This part is synchronous (runs instantly)

  // Simulating async task using setTimeout
  setTimeout(() => {
    console.log('async task1 completed = executed 1st timeout after 1 second');
  }, 1000);

  resolve(); 
  // ✅ Marks promise as fulfilled → triggers .then()
  // NOTE: This runs immediately, not after setTimeout

  reject();  
  // ❌ This will NEVER run because promise is already resolved above
  // Promise state cannot change once settled
});


// ==========================
// CONSUMING PROMISE 1
// ==========================

promise1
  .then(() => {
    console.log('promise1 is resolved or consumed'); 
    // ✅ Runs when resolve() is called
    // This runs BEFORE async task finishes
  })
  .catch(() => {
    console.log('there was an error in js'); 
    // Runs only if reject() is called (not in this case)
  });




// ==========================
// CREATING & CONSUMING PROMISE 2 DIRECTLY
// ==========================

new Promise((resolve, reject) => {

  console.log('inside promise 2'); 
  // ✅ Executes immediately when promise is created

  // Simulating another async task
  setTimeout(() => {
    console.log('async task2 completed = executed 2nd timeout after 1 second');

    resolve(); 
    // ✅ Here resolve is inside setTimeout
    // So promise will resolve AFTER async task completes
  }, 1000);

})
  .then(() => {
    console.log('promise 2 consumed'); 
    // Runs after resolve() which happens after 1 second
  })
  .catch(() => {
    console.log('there was some error'); 
    // Runs only if reject() is called
  });




// ==========================
// PROMISE 3 → Passing Data
// ==========================

const promise3 = new Promise((resolve, reject)=>{

  console.log('inside promise 3');
  // Runs immediately

  setTimeout(()=>{

    resolve({
      username: 'dhananjay', 
      email: 'dhananjay@gmail.com'
    });

    // ✅ You can pass parameters when calling resolve function
    // Most commonly these are objects or API response data

  },1000)
});


promise3.then((ObjFromPromise3Resolve)=>{

  // destructuring
  const {username} = ObjFromPromise3Resolve;
  const {email} = ObjFromPromise3Resolve;

  // accessing the values of Obj passed in resolve function
  // inside .then function
  console.log(`username :${username} , email :${email}`);

});




// ==========================
// PROMISE 4 → Then Chaining
// ==========================

const promise4 = new Promise((resolve, reject)=>{

  // let error = true;
  let error = false;

  // Simulating success or failure manually

  if(!error){
    resolve({username: 'dhananjay', email: 'dhananjay@gmail.com'});
  }else{
    reject('ERROR: promise4 rejected');
  }

});


promise4
  .then((ObjFromPromise4Resolve)=>{

    // Returning value to next .then() in chain
    return ObjFromPromise4Resolve.username 

  })

  .then((fromPreviousThen)=>{

    console.log(fromPreviousThen);
    // Receives returned value from previous .then()

  })

  .catch((fromPromise4Reject)=>{

    console.log(fromPromise4Reject);
    // Runs if reject() executes

  })

  .finally(()=>{

    console.log('bhai agar resolve hua ho ya reject hau ho par jo hona tha vo hogaya finally');

    // ✅ finally always runs
    // Used for cleanup tasks like stopping loader, closing connection etc.

  });
