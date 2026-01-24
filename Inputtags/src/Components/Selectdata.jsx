import React, { useState } from 'react'

const Selectdata = () => {
 const [data, setdata] = useState('')
 const [get, setget] = useState('')
  function prevent(e) {
    e.preventDefault();
    setget(data);
  }
    return (
    <div className='bg-amber-400 p-2 '>
      <form>
        <input type='file' onChange={(e)=>(
          setdata(e.target.value)
        )}/>
        <button className='border-black border-2 active:scale-50 '
        onClick={prevent}
        >Submit</button>
        <input type='text' value={get}/>
      </form>
      

    </div>
  )
}

export default Selectdata
