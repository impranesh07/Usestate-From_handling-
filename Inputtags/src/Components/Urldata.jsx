import React, { useState } from 'react'

const Urldata = () => {
    const [getdatavalue, setgetdatavalue] = useState(" ")
  function getdata(e) {
    e.preventDefault();
    if (getdatavalue) {
    window.location.href="https://"+getdatavalue;    
    } 
    
  }  
  return (
    <div className='bg-amber-400 p-3' >
       <form>
        <input type='url' placeholder='search hare'
        onChange={(e)=>(
         setgetdatavalue(e.target.value)
        )}
        />
         <button onClick={getdata}>Search</button>
       </form>
    </div>
  )
}

export default Urldata
