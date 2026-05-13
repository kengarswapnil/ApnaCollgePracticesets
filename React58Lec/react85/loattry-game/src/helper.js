function LottaryGame(n){
  let newArray = new Array(n);
  for(let i=0;i<n;i++){
    newArray[i] = Math.floor(Math.random() * 10);
  }

  return newArray;
}


function sum(newArray){
  return newArray.reduce((sum,curr)=> sum + curr,0);
}
export {LottaryGame,sum};