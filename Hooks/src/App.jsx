/* Usestates */
import React from 'react'
import { useState } from 'react'

const App = () => {
  const [a, setfirst] = useState(0)
  function increment() {
    setfirst(a+1)
  }
  return (
    <div>
      <h3>Show value of counter:- {a}</h3>
      <button onClick={increment}>Click</button>
    </div>
    
  )
}

export default App


/* use states work with object and array */

