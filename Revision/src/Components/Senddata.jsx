import React, { useState } from 'react'

const Senddata = () => {
 const [text, settext] = useState('');
  
   
  function get(e) {
    e.preventDefault();
    settext(' ');
    //console.log(text);
    localStorage.setItem('name',text);
   const a=localStorage.getItem('name')
   console.log(a);
   
  }
    return (
    <div>
      <form>
        <input type='text'
        value={text}
        onChange={(e)=>(
            settext(e.target.value)
        )}
        ></input>
        <button onClick={get
        }>Submit</button>
      </form>
    </div>
  )
}

export default Senddata
