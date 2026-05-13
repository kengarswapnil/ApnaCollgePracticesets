import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { calcLength } from 'framer-motion'
import { v4 as uuidv4 } from "uuid";

function App() {
  const [arr, setArr] = useState([{ task: "sample-task", id: uuidv4(),isDone:false }])
  const [task, setTask] = useState([]);


  function AddTask() {
    setArr((PREV) => ([...PREV, { task: task, id: uuidv4(),idDone:false }]))
    console.log(arr)
  }

  function completed(id){
      setArr((prev) => (
        prev.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isDone:!todo.isDone }
        } else {
          return todo
        }

      })
    ))
  }

  function DeleteTask(id) {
    setArr(arr.filter((todo) => todo.id !== id));
  }

  function ToUpperCase() {
    setArr((prev) => (
      prev.map((todo) => (
        { ...todo, task: todo.task.toUpperCase() }
      ))
    ))
  }

  function SingleUpperCase(id) {
    setArr((prev) => (
      prev.map((todo) => {
        if (todo.id === id) {
          return { ...todo, task: todo.task.toUpperCase() }
        } else {
          return todo
        }

      })
    ))

  }

  return (
    <>
      <h1>TO-DO-LIST</h1>
      <input type="text" placeholder='Enter Task' onChange={(e) => setTask(e.target.value)} />
      <br />
      <button onClick={AddTask}>Add Task</button>


      <hr />
      <ul>
        {arr.map((a) => (
          <li key={a.id}>

            <span style={{textDecoration : a.isDone ? "line-through" :"none"}}>{a.task}</span>
            <button onClick={() => DeleteTask(a.id)}>Delete</button>
            <button onClick={() => SingleUpperCase(a.id)}>SingleUpperCase</button>
            <button onClick={()=>completed(a.id)}>{a.isDone ? "completed" :"pending"}</button>
          </li>
        ))}
      </ul>
      <button onClick={ToUpperCase}>ToUpperCase</button>
    </>
  )
}

export default App
