// REMOVE THE IMAGE THAT IS CLICKED NOT THE LIST

// const img = document.querySelector('#images');
//   img.addEventListener('click',(e)=>{
//   const Remove = e.target.parentElement;
//    Remove.remove();
// })

// but if the mouse is cllicked on the li elment its parent element that is ul will remove hence everything eill be removed so we have to put some condition

const img = document.querySelector('#images');
  img.addEventListener('click',(e)=>{
  const imgToBeRemove = e.target;
  if(imgToBeRemove.tagName === 'IMG'){
   imgToBeRemove.parentElement.remove();
  }
})