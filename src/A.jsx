import React from 'react'
import useCheckonline from './utils/cutomHooks/useCheckonline.js'

const A = () => {
  
  let status =   useCheckonline()  ;

  return (
    <div>A is {status  ? "online 🟢" : "Offilne 🍎"}</div> 
  )
}

export default A