import React from 'react'
import useCheckonline from './utils/cutomHooks/useCheckonline.js'

const B = () => {
  return (
    <div>B is {useCheckonline() ? "online 🟢" : "Offilne 🍎"}</div>
  )
}

export default B