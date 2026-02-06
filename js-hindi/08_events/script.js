//There are three methods of using events on the elements 

///1. first is to use onclick method in the html file witht he elment itself ex - <img width="200px" id="photoshop" src="https://images... alt="photoshop" onclick="alert(event invoked from html file)">

const img1 = document.getElementById('japan');
const img2 = document.getElementById('river');
const img3 = document.getElementById('owl');
const img4 = document.getElementById('prayer');


//2.using onclick by selecting the leement in the script tag

img1.onclick = ()=>alert('event invoked from js file using onclick');

//3. using evenntListner
img2.addEventListener('click',(e) => alert("river clicked"),true);


img3.addEventListener('dragover',(e)=>{
  alert('something is being draged on owl');
  console.log(e.view);
  console.log(e.timeStamp);
  console.log(e.type) //dragover
},false);

img4.addEventListener('mouseover',()=>{
  alert('mouse is on the image4');
})

//EVENT PROPOGATION

// it has two context - 1. event bubbling(default)
//                      2. event capturing
// event bubling

const img = document.getElementById('photoshop');

// img.addEventListener('click',function(e){
//   console.log('clicked iside the ul');
// },false) // false to make it event bubbling or leave empty it is false by default

// img.addEventListener('click',function(e){
//   console.log('photoshop clicked');
// })

// first the event printing photoshop clicked will be inviked then the other one because it is like a bubble

//event capturing

img.addEventListener('click',function(e){
  console.log('clicked iside the ul');
},true) //true to make it event capturing

img.addEventListener('click',function(e){
  console.log('photoshop clicked');
})

// now first the event printing clicked inside the ul will be inviked then the other one because it is like a bubble 
// event.stopPropogation() can be used to prevent this propogation to other element