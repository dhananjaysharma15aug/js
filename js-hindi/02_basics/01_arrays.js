// ways to declare arrays
//1.
const arr = [1,2,3,4,5.5,true,"dhananjay",[1,2,3], {}]; // still an array and is also resizable

//2.
const arr1 = new Array(1,2,3,4,6,7);

console.log(arr1);
console.log(arr); // accesing full array directly

//accesing indivisual elements by there indexes

console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);
console.log(arr[5]);
console.log(arr[6]);
console.log(arr[7]);
console.log(arr[8]);

//modify an item in an array by giving a single array item a new value.
arr[0] = "hello";
console.log(arr);

//java scipt creats shallow copies of Arrays while passing it as a paramether ->  JavaScript creates a new array with the same elements as the original, but the nested objects or arrays within it still reference the same underlying values.  This means changes to nested properties in the copy will affect the original array. 

// Arrays inbuilt methods

//1. lenth -> Finding the length of an array
console.log(arr.length);


//2. Finding in an array

// -> Finding the index of items in an array

// indexOf() -> takes an item as an argument and will either return the item's index or -1 if the item is not in the array:

console.log(arr1.indexOf(3));

// -> Finding if the items is present in an array or not
console.log(arr1.includes(4)); // true

//3. Adding items
// push() -> To add one or more items to the end of an array 

arr1.push(10);
console.log(arr1);//[1, 2, 3 , 4, 6, 7, 10]

//unshift() -> To add an item to the start of the array

arr1.unshift(10);
console.log(arr1);//[10, 1, 2, 3 , 4, 6, 7, 10]

//4. Removing items
//pop() -> To remove the last item from the array (returns the item that was removed. To save that item in a new variable)

let popedItem = arr1.pop();
console.log(popedItem);
console.log(arr1); //[10, 1, 2, 3 , 4, 6, 7]

//shift() -> To remove the first item from an array

arr1.shift();
console.log(arr1);

//splice()  -> If you know the index of an item, you can remove it from the array

arr1.splice(1,1); // the first argument says where to start removing items, and the second argument says how many items should be removed. So you can remove more than one item
console.log(arr1);

/*slice() -> returns a shallow copy of a portion of an array into a new array, without modifying the original array.

-> Flexible indexing: Accepts optional start and end parameters:
-> start: Zero-based index to begin extraction (inclusive). Negative values count from the end.
->end: Zero-based index to stop extraction (exclusive). Negative values count from the end.
No arguments: slice() without parameters returns a full shallow copy of the array. */

let newarrray = arr1.slice(1,4);
console.log(arr1);//[ 1, 3, 4, 6, 7 ]
console.log(newarrray); // [3, 4, 6 ]

//5. Accessing every item

console.log(arr1);

for(const items of arr1){
  console.log(items);
}

//6. combining two arrays
//.join() -> he JavaScript join() method is used to combine all elements of an array into a single string. The elements are separated by a specified separator, with a comma (,) as the default.

console.log(arr1.join());

console.log(arr1.join('|'));

console.log(arr1);
