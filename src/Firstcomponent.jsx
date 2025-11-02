import React from 'react'
import './Custom.css'

const Firstcomponent = () => {
  let arr = [10, 20, 30, 40]
  let litag = arr.map((i) => <li key={i}>{i}</li>)

  const mystyle = {
    color : 'blue',
    backgroundColor : 'aqua'
  }

  return (
    <>
    <div>
      <h3 style={{color:'red',backgroundColor:'yellow',fontFamily:'Arial Black'}}>

      Component created by me....</h3>
      <h4 style={mystyle}>internal css</h4>
      <p>{12 + 3}</p>
      <ul>{litag}</ul>
    </div>
    <div className='box'></div>
    </>
  )
}

export default Firstcomponent