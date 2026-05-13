let p = document.querySelector('p')
p.addEventListener('mouseout',()=>{
  p.style.backgroundColor = 'red'
})


let Input = document.querySelector('input')
Input.addEventListener('keypress',(e)=>{
  console.log(Input.value)
  console.log(e.key)

})


