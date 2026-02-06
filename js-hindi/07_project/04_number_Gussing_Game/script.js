// //input field

// const subtitle = document.querySelector('.subtitle');

// const guess_input = document.querySelector('.guess-input');

// const submit = document.querySelector('.guess-btn');

// //result box
// const resultBox = document.querySelector('.result-box');

// const previous_guesses = document.querySelector('.previous span');

// const guess_history = document.createElement('span');
// guess_history.className =  'previous span';

// let attempsShower = document.querySelector('.remaining span')

// let remainingAttempts = parseInt(attempsShower.innerHTML);

// const message = document.querySelector('.message');

// //Answer number
// const answer = Math.floor(Math.random() * 100) + 1;
// console.log(answer);

// //starting

// submit.addEventListener('click', (e) => start(e));

// /*The addEventListener() method usually takes three parameters: 
// 1. The Event (String): The name of the action to watch for, like 'click', 'submit', or 'keydown'.

// 2. The Listener/Callback (Function): This is the code you want to run. When the event happens, the browser calls this function automatically.

// When the event occurs, the browser doesn't just run your function; it also gives your function a special gift: the Event Object (often named e, evt, or event). 

// This object contains all the "behind-the-scenes" details of the action, such as:

// 1. e.target: Which exact element was clicked.
// 2. e.preventDefault(): A method to stop default browser actions, like a form refreshing the page.
// 3. e.key: Which key was pressed (for keyboard events). 

// */

// const start = (e) => {
//   e.preventDefault();
//   const inputValue = guess_input.value;
//   previous_guesses.replaceWith(guess_history);
//   validateInput(inputValue);
// }

// const validateInput = (inputValue) => {
//   inputValue <= 0 || inputValue > 100 ? subtitle.innerHTML = "❌ plesase enter a number between 1 and 100" : subtitle.innerHTML = `Entered value : ${inputValue}`;
//   evaluateInput(inputValue);
// }

// const restart = () => {
//   submit.addEventListener('click', () => {
//     location.reload();
//   })
// }



// const evaluateInput = (inputValue) => {

//   if (inputValue < answer && remainingAttempts > 1) {
//     remainingAttempts--;
//     attempsShower.innerHTML = remainingAttempts;
//     message.innerHTML = "guess a little heigh";
//     guess_history.append(`${inputValue} `);

//   }

//   else if (inputValue > answer && remainingAttempts > 1) {
//     remainingAttempts--;
//     attempsShower.innerHTML = remainingAttempts;
//     message.innerHTML = "guess a little lower";
//     guess_history.append(`${inputValue} `);
//   }

//   else if (inputValue == answer) {
//     guess_history.parentElement.remove();
//     attempsShower.parentElement.remove();
//     message.innerHTML = "you guessed it right";
//     submit.innerHTML = "Play Again";
//     restart();
//   }

//   else {
//     attempsShower.parentElement.innerHTML = `the correct answer was ${answer}`;
//     submit.innerHTML = "Try Again";
//     message.innerHTML = "Better luck next time";
//     guess_input.remove();
//     restart();
//   }
// }


// ==========================
// INPUT ELEMENTS
// ==========================

// Subtitle text (used to show hints or errors)
const subtitle = document.querySelector('.subtitle');

// Input field where user types the number
const guess_input = document.querySelector('.guess-input');

// Button used to submit guess
const submit = document.querySelector('.guess-btn');


// ==========================
// RESULT DISPLAY ELEMENTS
// ==========================

// Box where result messages appear
const resultBox = document.querySelector('.result-box');

// Span that displays previous guesses
const previous_guesses = document.querySelector('.previous span');

// Creating a new span dynamically to store guess history
const guess_history = document.createElement('span');
guess_history.className = 'previous span';

// Remaining attempts counter
let attempsShower = document.querySelector('.remaining span');
let remainingAttempts = parseInt(attempsShower.innerHTML);

// Message shown for hints or result
const message = document.querySelector('.message');


// ==========================
// RANDOM ANSWER GENERATION
// ==========================

// Generate a random number between 1 and 100
const answer = Math.floor(Math.random() * 100) + 1;
console.log(answer); // For testing purposes


// ==========================
// EVENT LISTENER
// ==========================

// When submit button is clicked → start game logic
submit.addEventListener('click', (e) => start(e));

/*
addEventListener() explanation:

1. "click" → event type
2. start() → function that runs when clicked

The browser automatically passes an event object (e)
e.preventDefault() stops page refresh
*/


// ==========================
// GAME START FUNCTION
// ==========================

const start = (e) => {
  e.preventDefault(); // prevent page reload

  const inputValue = guess_input.value;

  // Replace old span with new guess history span
  previous_guesses.replaceWith(guess_history);

  // Validate user input
  validateInput(inputValue);
};


// ==========================
// INPUT VALIDATION
// ==========================

const validateInput = (inputValue) => {

  if(inputValue <= 0 || inputValue > 100) // Check if number is between 1 and 100
  {
    subtitle.innerHTML = "❌ plesase enter a number between 1 and 100"
  }else{
    subtitle.innerHTML = `Entered value : ${inputValue}`;
    // If valid, check answer
    evaluateInput(inputValue);
  }
 
  
   
 
};


// ==========================
// RESTART GAME FUNCTION
// ==========================

const restart = () => {
  submit.addEventListener('click', () => {
    location.reload(); // reloads the page
  });
};


// ==========================
// MAIN GAME LOGIC
// ==========================

const evaluateInput = (inputValue) => {

  // Case 1: Guess is smaller than answer
  if (inputValue < answer && remainingAttempts > 1) {

    remainingAttempts--;
    attempsShower.innerHTML = remainingAttempts;

    message.innerHTML = "guess a little heigh";
    guess_history.append(`${inputValue} `);
  }

  // Case 2: Guess is larger than answer
  else if (inputValue > answer && remainingAttempts > 1) {

    remainingAttempts--;
    attempsShower.innerHTML = remainingAttempts;

    message.innerHTML = "guess a little lower";
    guess_history.append(`${inputValue} `);
  }

  // Case 3: Correct guess
  else if (inputValue == answer) {

    guess_history.parentElement.remove();
    attempsShower.parentElement.remove();

    message.innerHTML = "you guessed it right";
    submit.innerHTML = "Play Again";

    restart();
  }

  // Case 4: No attempts left
  else {

    attempsShower.parentElement.innerHTML = `the correct answer was ${answer}`;
    submit.innerHTML = "Try Again";

    message.innerHTML = "Better luck next time";
    guess_input.remove();

    restart();
  }
};
