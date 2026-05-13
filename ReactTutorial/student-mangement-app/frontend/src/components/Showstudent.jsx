
import React from 'react'

const Showstudent = ({ Student }) => {
  return (
    <div>

      <div className='container border mt-2 mb-2 rounded'>
        <table class="table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Age</th>
              <th scope="col">Course</th>
            </tr>
          </thead>
          {Student && Student.map((s, i) => (
            <tbody>
              <tr>
                <th scope="row">{i}</th>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.course}</td>
              </tr>
            </tbody>

          ))}
        </table>
      </div>

    </div>
  )
}



export default Showstudent
