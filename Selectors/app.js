// let obj = document.getElementById("mainImg")
// console.log(obj)
// obj.src = "./download.jpg"



// getelement by classname

let smallImg = document.getElementsByClassName("oldImg")
for(let i=0;i<smallImg.length;i++){
  smallImg[i].src = "./download (1).jpg"
}


// setAttribute 

let AImg = document.querySelector("#mainImg");

AImg.getAttribute('id');   // "mainImg"
AImg.setAttribute('src', "./download.jpg");  // ✅ correct


let h1 = document.querySelector("#heading")

h1.classList.add("heading2")
