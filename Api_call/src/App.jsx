import React, { useState } from 'react'



const App = () => {

const [all_data, setall_data] = useState([])

async function call() {
  const response=await fetch('https://picsum.photos/v2/list')
  const data= await response.json();
  console.log(data);
  
  setall_data(data);
}

  return (
    <div>
      <button onClick={call}>Click+</button>
        <ul>
          {all_data.map((e)=>(
         
           <li >
            <h5>{e.author}</h5>
            <img 
            src={e.download_url}>
            </img>
           </li>
               
          ))}


        </ul>

      



      
    </div>
  )
}

export default App
