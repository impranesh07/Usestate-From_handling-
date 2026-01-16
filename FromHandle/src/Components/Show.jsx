import React from 'react'

const Show = ({showdata}) => {

  return (
    <div>
      <ul>{showdata.map((elem)=>(
        <li>{elem}</li>
      ))}</ul>
    </div>
  )
}

export default Show
