/* usestates with array / destructuring / prep*/

import { useState } from "react"

const App = () => {
const [array, setfirst] = useState([12,8,9,65])
 
//arraw function , destucturing, store in new array , push in new array  

const change = ()=>{
   const array2=[...array]; //destucturing 
   array2.push(221)
   setfirst(array2);
}

//use map and li to print
  return (
      <>
      <ul>
      {array.map( (elem)=>(
        <li>{elem}</li>
      ))}
      </ul>
      <button onClick={change}>click</button>
      </>
    
  )
}

export default App
