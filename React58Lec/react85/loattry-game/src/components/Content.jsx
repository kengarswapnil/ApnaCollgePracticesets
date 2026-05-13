import React from 'react'
import {LottaryGame,sum} from '../helper'
import { useState } from 'react'

const Content = () => {
   const [laottay, setLottary] = useState(LottaryGame(3))
   let win = sum(laottay)  === 15; 
  return (
    <div>
      <div className='border  customwidth'>
         
         <h6 className='text-center'>Lottary game</h6>
           <hr />
           <div className='d-flex '>
            <p>{laottay[0]}</p><p>{laottay[1]}</p><p>{laottay[2]}</p>
           </div>
         <hr />
            <h3>{win && "Congrats"}</h3>
         <hr />

         <button className='btn btn-success' onClick={()=>setLottary(LottaryGame(3))}>Lottary</button>
      
      </div>
    </div>
  )
}

export default Content
