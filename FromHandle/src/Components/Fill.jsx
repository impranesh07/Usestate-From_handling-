import React, { useState } from 'react'

const Fill = ({data}) => {

  const [text, settext] = useState('')

  function relode(e) {
    e.preventDefault()
    data(text)
    settext(' ')
  }

  return (
    <div>
      <form onSubmit={(e)=>(
      relode(e)  
      //console.log(e.target.value)
      )}>
      <input type='text' placeholder='Enter text' 
       value={text}
       onChange={(e)=>(
        //console.log(e.target.value)
        settext(e.target.value)
       )}
      />
      <button >Submit</button>
      </form>
    </div>
  )
}

export default Fill
