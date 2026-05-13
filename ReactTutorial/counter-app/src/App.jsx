
import './App.css'
import Counter from './components/Counter'
import Header from './components/Header'
import React, { useState } from 'react'
function App() {
  const [Incre,setIncre] = useState(0);
  function Increment(){
    setIncre(Incre +1);
  }

  function Decrement (){
    setIncre(Incre -1)
  }

  return (
    <>
    <Header/>
    <Counter Decrement={Decrement} Increment={Increment} Incre={Incre}/>
    </>
  )
}

export default App
