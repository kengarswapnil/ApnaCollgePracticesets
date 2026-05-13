

const Counter = ({Incre,Decrement,Increment}) => {
  let styles = {margin:"auto",height:"200px",width:"200px" ,border:"1px solid black ",padding:"10px",borderRadius:"10px"}

  
  return (
    <div>
      <div style={styles}>
          <p>Count :{Incre}</p>
          <button className='btn btn-success' onClick={Increment}>Increment</button>
          <button className='btn btn-danger' onClick={Decrement}>Decrement</button>
      </div>
    </div>
  )
}

export default Counter
