let btn = document.querySelector('button')
// btn.addEventListener('click',changeColor)

let h1 = document.querySelector('h1');
// h1.addEventListener('click',changeColor)

let p = document.querySelector('p')
// p.addEventListener('click',changeColor)

function changeColor(){
  console.log("clicked")
  this.style.backgroundColor = 'red'
  this.style.textColor = 'white'
}

p.addEventListener('mouseout',changeColor)
h1.addEventListener('mouseenter',changeColor)
btn.addEventListener('mouseenter',changeColor)