import React from 'react'

const Radio = () => {
   function getvalue(elem) {
     console.log(elem);
   }
    return (
    <div className='bg-amber-300'>
      <form onClick={(e)=>(
        getvalue(e.target.value)
      )}>
       Name: <input type='radio' name='name' value='nm'/>
       Roll: <input type='radio' name='name' value='roll'/>
        Address:<input type='radio' name='name' value='add'/>
      </form>
    </div>
  )
}

export default Radio
