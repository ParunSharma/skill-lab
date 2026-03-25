// import React, { useState } from 'react'

//  function App() {
//   const[count,setCount]=useState(0)
//   return (
//     <div className='app'>
      
//     <div>BUTTON CLICKED -{count} time</div>
//     <button onClick={()=>{setCount((prev)=>prev+1);setCount((prev)=>prev+1);setCount((prev)=>prev+1)}}>Click</button>
//     </div>
//   )
// }
// export default App;


// import React from 'react'

// function App() {
//   const[state,setState]=useState({count:0,clicks:0})
//   return (
//     <div className='App'>
//       <div>Button Clicked -{state.count} time</div>
//       <div>click -{state.click}</div>
//       <button onClick={()=>{setState({...state,count:state.count+1,clicks:state.clicks+2})}}>click</button>
//     </div>
//   )
// }

// export default App;

import {useState,React} from "react"

function App() {
  return (
    <div className='App'>
      <div>{item}</div>
      <button onClick ={()=>{setItem([...items,`${item.length+1}`])}}>Add item</button>
       
    </div>
  );
}

export default App
