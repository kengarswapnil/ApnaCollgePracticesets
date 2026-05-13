function getNum() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let random = Math.floor(Math.random() * 10) + 1;
      console.log(random);
      resolve();
    }, 2000);
  });
}

async function demo() {
  await getNum();
  await getNum();
  await getNum();
  await getNum();
}

function changecolor(color, delay) {
  return new Promise((resolve, reject) => {
    let num = Math.floor(Math.random() * 10) + 1;

    if (num < 3) {
      reject("Reject");
    }
    setTimeout(() => {
      document.querySelector("h1").style.color = color;
      resolve("color changed");
    }, delay);
  });
}

async function demo2() {
  try {
    await changecolor("red", 1000);
    await changecolor("orange", 1000);
    changecolor("green", 1000);
  } catch (err) {
    console.log(err);
  }

  let a = 2;
  b = a + 3;
  console.log(b);
}

async function GetApi() {
  apiBtn = document.getElementById("btn");
  await fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => console.log(data))
    .catch((err) => console.log(err));
}
