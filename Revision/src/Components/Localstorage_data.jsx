import React, { useState } from 'react'

const Localstorage_data = () => {
 const [first, setfirst] = useState('')
 function pre(e) {
    e.preventDefault();
    console.log(first);
    if (JSON.parse(localStorage.getItem('name'))==null) {
        const array=[first];
        localStorage.setItem("name", JSON.stringify(array));
    }else{
    const v=JSON.parse(localStorage.getItem('name'));
     v.push(first);
     localStorage.setItem('name',JSON.stringify(v));
    }

 }
 
return (
    <div>
      <form>
        <input type='text' placeholder='Enter data'
        value={first}
        onChange={(e)=>(
            setfirst(e.target.value)
        )}
        ></input>
        <button
        onClick={pre}
        >Submit</button>
      </form>
    </div>
  )
}

export default Localstorage_data
