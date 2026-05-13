import { useState } from 'react'
import './App.css'

function App() {
  // const [count, setCount] = useState({
  //   blueClor:0,
  //   redColor:0,
  //   greebColor:0
  // })

  const [arr,setArr] = useState([1]);

  function Increment(){
     arr.push(2);
     setArr([...arr,2])
     console.log(arr)
  }
  // function Increment2(){
  //   setCount({...count,redColor:count.redColor + 1});
  // }
  // function Increment3(){
  //   setCount({...count,greebColor:count.greebColor + 1});
  // }

  return (
    <>
       <p >Array:{arr}</p>
         <button onClick={Increment}>+1</button>
        {/* <p>redColor:{count.redColor}</p>
          <button onClick={Increment2}>+1</button>
         <p>redColor:{count.greebColor}</p>
           <button onClick={Increment3}>+1</button> */}
    
    </>
  )
}

export default App
