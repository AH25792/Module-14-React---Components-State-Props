import React, { useState } from 'react'

// state are mutable component
// state value can be changed 
// state it's used within a one component we can't send data to another 
// component

 const Stateexample = () => {
    // usestate - hooks
    const[Count,setcount] = useState(10)
    const[name,setname] =   useState('ABCD')
    const addcount = () =>{
        setcount(Count+1)

    }
    const changename =() =>{
           setname (prompt("Enter your name (letters only):"))
    }
  return (
    <div>Stateexample
        <h3>Count is == {Count}</h3>
        <h3>Name is == {name}</h3>
        <button onClick={addcount}>Add Counter</button>
        <button onClick={changename}>Edit name</button>

    </div>
    
  )
}

export default Stateexample

