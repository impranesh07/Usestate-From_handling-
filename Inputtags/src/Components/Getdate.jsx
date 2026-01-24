import React, { useState } from 'react'

const Getdate = () => {
    const [first, setfirst] = useState()
     const [get, setget] = useState('')
    function change(params) {
        params.preventDefault();
        setget(first);
    }
  return (
    <div className='bg-white p-2'>
      <form>
        <input type='date'
         onChange={(e)=>(
          setfirst(e.target.value)
         )}
        />
        <button className='border-2 border-black active:bg-red-700'
        onClick={change}
        >Submit</button>
      </form>
      <input type='text' placeholder='enter text ' className='border-2 border-black' value={get}
      onChange={(e)=>(
       console.log(e)
      )}
      />
    </div>
  )
}

export default Getdate
