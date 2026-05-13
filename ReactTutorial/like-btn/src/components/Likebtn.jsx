import React from 'react'
import { useState } from 'react'

const Likebtn = () => {
 const [isliked ,setisliked] = useState(false);
 let style = {color:"red"}
 function handleLike(){
  setisliked(!isliked)
 }
  return (
    <div className='text-center' >
      <p onClick={handleLike}>
      {isliked ? <i class="fa-regular fa-heart"></i> :<i class="fa-solid fa-heart"  style={style}></i>}
      </p>
    </div>
  )
}

export default Likebtn
