import React, { useEffect, useState } from 'react'
import Localstorage_data from './Components/Localstorage_data'
/*
import Resources from './Components/Resources'
import Senddata from './Components/Senddata'
*/



const App = () => {
 // const [getdata, setgetdata] = useState() 
   //console.log(getdata);

   /*function dataset(elem) {
    setgetdata(elem)
   }
   */

  return (
    <div>
      <h1>hello java</h1>
     {/* <Resources/>  <Senddata/>  */}
    <Localstorage_data/>
     
    </div>
  )
}

export default App
