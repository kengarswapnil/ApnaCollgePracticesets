// function one(){
//   return 1;
// }


// function two(){
//   return one() + one();
// }


// function three(){
//   let res =  two() + one()
//   console.log(res);
// }

// three()




function changeColor(color){
    document.querySelector('h1').style.color = color

}

setTimeout(()=>changeColor("green"),1000)

setTimeout(()=>changeColor("orange"),2000)

setTimeout(()=>changeColor("green"),3000)



// function callstack(reslove,reject ){
//      let s = Math.floor(Math.random() * 10)
//      if(s > 4){
//       reslove("resolved")
//      }else{
//       reject("reject")
//      }
// }

// callstack(()=>{
//   console.log("success")
// },
// ()=>{
//   console.log("error")
// }
// )

// promise 

function callstack2(){
  return new Promise((resolve,reject)=>{
     let s = Math.floor(Math.random() * 10)
     if( s > 4){
      resolve("resolved")
     }else{
      reject("reject")
     }
  })
}

callstack2().then(()=>{
  console.log("promise resolve")
})
.catch(()=>{
  console.log("Promise  reject")
})