import React, { useState } from 'react'
import Fill from './Components/Fill'
import Show from './Components/Show'

const App = () => {
  const [getdata, setgetdata] = useState([])
  
    
    function value(e){
      const arr=[...getdata,e]
      setgetdata(arr);
      //console.log(e);
    }

  return (
    <div>
      <Fill data={value} />
      <Show showdata={getdata} />
    </div>
  )
}

export default App
