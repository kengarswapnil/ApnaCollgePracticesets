import React, { useReducer, useState } from 'react'
import { TodoReducer, initalToDo } from '../Context/TodoReducer'
import { input, li } from 'framer-motion/client'

const Todo = () => {
  const [state, dispatch] = useReducer(TodoReducer, initalToDo);
  const [input, setInput] = useState('');
  function HandleADD() {
    if (input.trim() == '') return;
    dispatch({ type: "ADD", text: input })
    setInput('')
  }
  return (
    <div>
      <h1 className='text-light bg-primary text-center p-2'>TODO-APP</h1>
      <div className='border p-3 mx-auto rounded' style={{ height: "auto", width: "300px" }}>
        <input type="text" placeholder='Enter Task' onChange={(e) => setInput(e.target.value)} />
        <button className='btn btn-success ms-2' onClick={HandleADD}>ADD</button>

        <ol>
          {state.todos.map((t, i) => (
            <li className='text-start'>  <span onClick={() => dispatch({ type: "TOGGLE_TODO", id: t.id })}>{t.text}</span><span><button className='btn btn-danger ms-5 mt-2' onClick={() => dispatch({ type: "DELETE_TODO", id: t.id })}>X</button></span> </li>
          ))}
        </ol>
      </div>


    </div>
  )
}

export default Todo
