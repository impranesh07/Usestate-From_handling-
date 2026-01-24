import React, { useState } from 'react'
import Selectdata from './Components/Selectdata'
import Getdate  from './Components/Getdate'
import Color from './Components/Color'
import Range from './Components/Range'
import Checkbox from './Components/Checkbox'
import Radio from './Components/Radio'
import Urldata from './Components/Urldata'
/*
 <input type='button' value='submit'/>
      <input type='text' placeholder='Enter text'/>
     * <input type='checkbox'/>
     * <input type='radio'/>
     * <input type='file'/>       
      <input type='image'/> it i a graphical search button 
     * <input type='color'/>
     * <input type='date'/>
    ** <input type='url'/>
     * <input type='range'/>
*/

const App = () => {
  return (
    <div className="tags bg-blue-700 h-[100vh] w-full p-3">
      {/* <Selectdata/>    <Getdate/>   <Color/> <Range/>  <Checkbox/>   <Radio/> */} 
    <Urldata/>
   
    </div>
  )
}

export default App