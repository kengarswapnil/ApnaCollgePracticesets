let Input = document.querySelector('input')
// Input.addEventListener('keydown',(e)=>{
//  console.log('key = ',e.key)
//  console.log('code = ',e.code)
// })

let form = document.querySelector('form')

form.addEventListener('submit',(e)=>{
  e.preventDefault();
})


form.addEventListener('change',(e)=>{
   e.preventDefault();
  let Input = form.elements[0].value
  console.log(Input)
})

let p = document.querySelector('p')

Input.addEventListener('input',(e)=>{
  console.log(Input.value)
  p.innerHTML = Input.value
})