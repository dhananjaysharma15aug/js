const myObj = {
  js:"javaScript",
  cpp:"C++",
  rb:"ruby",
  swift:"weift by apple"
}

for (const key in myObj) {
   console.log(key," :- ",myObj[key]);
}


const arr = ["zero","one","three","four","five"];

for(const i in arr){
  console.log(i);// output - 0 1 2 3 4
}
/* also works for array where it returns ths keys
arrays keys by default are it's indexed that is being returned in the above example*/

for(const i in arr){
  console.log(i," :- ",arr[i]);/* output -  0  :-  zero
1  :-  one
2  :-  three
3  :-  four
4  :-  five
*/
}

//it dosn't workes on maps as in java maps are not iterables