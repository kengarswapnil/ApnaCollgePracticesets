
let btn = document.querySelector('button')

btn.addEventListener('click',()=>{
let h1 = document.querySelector('h1')
let randomColor = RandomColor()
h1.innerText = randomColor

let div = document.querySelector('.color')
div.style.backgroundColor = randomColor

})


function RandomColor(){
  let red = Math.floor(Math.random() * 255)
  let green = Math.floor(Math.random() * 255)
  let blue = Math.floor(Math.random() * 255)

  let color = `rgb(${red},${green},${blue})`
  return color
}