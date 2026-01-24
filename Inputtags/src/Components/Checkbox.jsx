import React, { useEffect, useState } from 'react'

const Checkbox = () => {
    const [get, getvalue] = useState()
    useEffect(function f1() {
     if (get) {
        console.log("hello");
     }else{
        console.log("hi");
     }
    },[get])
  return (
    <div className='bg-amber-400'>
      <form>
        Click<input type='checkbox'
        checked={get}
        onChange={(e)=>(
            getvalue(e.target.checked)
        )}
        
        />
      </form>
    </div>
  )
}

export default Checkbox
