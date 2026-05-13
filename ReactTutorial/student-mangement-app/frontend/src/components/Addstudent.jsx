import React, { useState } from 'react'
import axios from 'axios'

const Addstudent = ({fetchStudents}) => {
  const [UserName, setUserName] = useState("")
  const [UserAge, setUserAge] = useState("")
  const [UserCourse, setUserCourse] = useState("")

  const  getValue = async( ) =>{
       try{
        const newStudent = {
            name:UserName,
          age:Number(UserAge),
          course:UserCourse
         }
        
         const res = await axios.post('http://localhost:3000/api/add',newStudent);
         fetchStudents();
       }catch(error){
        console.log(error)
       }
  }


  return (
    <div>

      <div className="container mt-3 border p-3 rounded">
        <h4 className='text-primary mb-4'>Add New Student</h4>
        <div className=" d-flex justify-content-evenly">
          <div class="form-floating ">
            <input type="text" class="form-control" id="name" placeholder="Name" onChange={(e) => setUserName(e.target.value)} />
            <label for="floatingInput">Enter the name</label>
          </div>
          <div class="form-floating">
            <input type="text" class="form-control" id="age" placeholder="Password" onChange={(e) => setUserAge(e.target.value)} />
            <label for="floatingPassword">Enter the Age</label>
          </div>
          <div class="form-floating">
            <input type="text" class="form-control" id="course" placeholder="Password" onChange={(e) => setUserCourse(e.target.value)} />
            <label for="floatingPassword">Course</label>
          </div>
          <button className='btn btn-primary' onClick={getValue}>+ AddStudent</button>
        </div>
      </div>
    </div>
  )
}

export default Addstudent
