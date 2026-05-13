let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
  data = await getFact();
  document.getElementById("res").innerText = data;
  console.log(data);
});

let url = "https://catfact.ninja/fact";

async function getFact() {
  try {
    let res = await axios.get(url);
    return res.data.fact;
  } catch (err) {
    console.log(err);
  }
}



// index.html2 getting data on universites based on the country name in input 
btn = document.querySelector("button");
let url2 = "http://universities.hipolabs.com/search?name=";

btn.addEventListener("click", async () => {
  country = document.querySelector("input").value;
  let colArr = await getdata2(country);
  console.log(colArr);
  show(colArr);
});

//showing in list format data
function show(colArr) {
  let list = document.querySelector(".list");
  list.innerText = ""
  for (col of colArr) {
    let li = document.createElement("li");
    li.innerText = col.name;
    list.appendChild(li);
  }
}


//getting data through the api using axios
async function getdata2(country) {
  try {
    let res = await axios.get(url2 + country);
    return res.data;
  } catch (err) {
    console.log(err);
    return [];
  }
}
