let gamSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "purple", "orange"];

let started = false;
let level = 0;

let p = document.querySelector("p");

document.addEventListener("keypress", () => {
  if (started == false) {
    console.log("game started");
    started = true;
    levelUP();
  }
});

function flashbtn(btn) {
  btn.classList.add("flash");
  setTimeout(() => {
    btn.classList.remove("flash");
  }, 250);
}

function levelUP() {
  userSeq = [];
  level++;

  let randIdx = Math.floor(Math.random() * btns.length);
  let ranColor = btns[randIdx];
  let randbtn = document.querySelector(`.${ranColor}`);

  console.log("Level:", level);
  gamSeq.push(ranColor);
  console.log(gamSeq);
  p.innerText = `Level ${level}`;
  flashbtn(randbtn);
}

function checkSeq(idx) {
  if (gamSeq[idx] === userSeq[idx]) {
    if (gamSeq.length == userSeq.length) {
      levelUP();
    }
  } else {
    p.innerHTML = `Game Over! Your Score is <b>${level} </b> <br> Press any key to Start `;
    document.querySelector('body').style.backgroundColor = 'red'
    setTimeout(()=>{
        document.querySelector('body').style.backgroundColor = 'white'
    },1000)
   
    Reset();
  }
}

function pressbtn() {
  let btn = this;
  flashbtn(btn);
  userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkSeq(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", pressbtn);
}

function Reset() {
  started = false;
  userSeq = [];
  gamSeq = [];
  level = 0;
}
