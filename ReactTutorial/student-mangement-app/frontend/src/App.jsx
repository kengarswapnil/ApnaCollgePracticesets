import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Heade from './components/Heade'
import Addstudent from './components/Addstudent'
import Showstudent from './components/Showstudent'
import axios from 'axios'

function App() {
  const [Student, setStudent] = useState([])
  const fetchStudents = async () =>{
     
    try{
     const res = await axios.get('http://localhost:3000/api/');
      console.log("DATA:", res.data);
     setStudent(res.data)
    }catch(error){
      console.log(error)
    }

  };

  useEffect(()=>{
    fetchStudents()
  },[])

  return (
    <>
     <Heade Student={Student}/>
     <Addstudent fetchStudents={fetchStudents}/>
     <Showstudent Student={Student}/>
    </>
  )
}

export default App
