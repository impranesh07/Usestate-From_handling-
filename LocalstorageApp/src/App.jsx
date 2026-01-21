import React, { useState } from 'react'

const App = () => {
  const [data, setdata] = useState('')
  function change(e) {
    e.preventDefault();
    const localdata=JSON.parse(localStorage.getItem('name'));
    if (localdata==null) {
       const arr=[data]
       localStorage.setItem('name',JSON.stringify(arr));
    }else{
      const newdata=JSON.parse(localStorage.getItem('name'));
      newdata.push(data)
      localStorage.setItem('name',JSON.stringify(newdata));
    }

  }
  //localStorage.clear()
  /*const obj={
    name:"Pranesh",
    roll:12,
    add:"kolkata"
  }*/
  //localStorage.clear()
  /*
  const data=JSON.stringify(obj);
  localStorage.setItem('user_data',data);
  console.log(typeof(data));
  */
  return (
    <>
     <form>
      <input type='text' placeholder='enter text'
       value={data}
       onChange={(e)=>(
        setdata(e.target.value) 
       )}
      ></input>
      <button onClick={change}>Submit</button>
     </form>
    </>
  )
}

export default App
