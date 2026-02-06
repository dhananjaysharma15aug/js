let marvel_heroes = ['captain_america', 'iron_man', 'hulk', 'hawkeye'];
const dc_heroes = ['superman', 'flash', 'batman', 'wonder_woman'];

// ❌ push() adds dc_heroes as a SINGLE element (nested array)
marvel_heroes.push(dc_heroes);
console.log(marvel_heroes);
// [
//   'captain_america',
//   'iron_man',
//   'hulk',
//   'hawkeye',
//   [ 'superman', 'flash', 'batman', 'wonder_woman' ]
// ]

// Accessing "flash"
console.log(marvel_heroes[4][1]); // flash

marvel_heroes = ['captain_america', 'iron_man', 'hulk', 'hawkeye'];

// ❌ Using + converts arrays to strings
console.log(marvel_heroes + dc_heroes);
// "captain_america,iron_man,hulk,hawkeye,superman,flash,batman,wonder_womansuperman,flash,batman,wonder_woman"

// ❌ Still string concatenation
let newArr = marvel_heroes + dc_heroes;
console.log(newArr);

// ✅ Correct way: 
// -> concat()
const allHeroes = marvel_heroes.concat(dc_heroes);
console.log(allHeroes);
// [
//   'captain_america',
//   'iron_man',
//   'hulk',
//   'hawkeye',
//   [ 'superman', 'flash', 'batman', 'wonder_woman' ],
//   'superman',
//   'flash',
//   'batman',
//   'wonder_woman'
// ]

//-> spread oprator :syntax -> [...marvel_heroes, ...dc_heroes]
all_new_heroes = [...marvel_heroes, ...dc_heroes];
console.log(all_new_heroes); //['captain_america','iron_man','hulk','hawkeye','superman','flash','batman','wonder_woman']

//CONVERTINNG STRING TO ARRAY

let str = 'dhananjay';
let arr = Array.from(str);
console.log(arr);
// [
//   'd', 'h', 'a',
//   'n', 'a', 'n',
//   'j', 'a', 'y'
// ]