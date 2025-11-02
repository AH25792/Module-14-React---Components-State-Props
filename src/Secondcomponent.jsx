import React from 'react'


// props   send data from parent component to child 
// we can use two method use props keyword or destructuring
//  props are inmutable or value can't change

//  const Secondcomponent = (props) => {
    // <h4>name is -- {myname.myname}</h4>

 const Secondcomponent = ({myname,myage,sal}) => {
  

  

  return (
    <div>
        <h2 style={{color: '#268', backgroundColor:'red',fontFamily:'cursive',fontSize:'1'}}>
         Second Component Created By Me.</h2>
        <h4>name is -- {myname}</h4>
        <h4>age is --{myage}</h4>
        <h4>salary is {sal}</h4>
    </div>
  )
}

export default Secondcomponent