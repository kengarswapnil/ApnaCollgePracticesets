let btn = document.querySelector('button')
let ul = document.querySelector('ul')

btn.addEventListener('click',()=>{
  let input1 = document.querySelector('#input1')
  let input2 = document.querySelector('#input2')

  let p = document.createElement('li');
 
  p.innerHTML = input1.value + input2.value
  ul.appendChild(p)
  p.style.textAlign = 'left'
  p.style.padding = '20px'

  let deleteBtn = document.createElement('button')
  deleteBtn.innerText = 'Delete'
  deleteBtn.style.backgroundColor = 'red'
  deleteBtn.style.color = 'white'
 p.appendChild(deleteBtn)
})



ul.addEventListener('click',(event)=>{
  if(event.target.nodeName === 'BUTTON'){
    let listItem = event.target.parentElement;
    listItem.remove()
    console.log("deleted")
  }
})  