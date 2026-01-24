import React, { useState } from 'react'

const Range = () => {
   const [change, setchange] = useState()
   function getvalue(p) {
    p.preventDefault();
    console.log(change);
   } 
    return (
    <div className='bg-amber-400'>
      <form>
       Min:10 <input type='range' max={120} min={10}
        onChange={(e)=>(
        setchange(e.target.value)
        )}
        />Max:120
        <button
         onClick={getvalue}
        >Submit</button>
      </form>
    </div>
  )
}

export default Range
