import React, { useState } from 'react'

const Color = () => {
   const [getcode, getcodedata] = useState() 
  return (
    <div className='bg-white p-3 flex'>
       <form>
        Select color:<input type='color'
        onChange={(e)=>(
        getcodedata(e.target.value)
        )}
        />
       </form>
       <div className='box h-24 w-[120px] bg-black border-2' style={{backgroundColor:getcode}} >

       </div>
    </div>
  )
}

export default Color
