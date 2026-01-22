import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Home from './Pages/Home'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <div>
      <div className="nab">
         {/* working but there is a relode to stop reload we use Link tag of Dom
         <a href='/'>Home</a>
         <a href='/about'>About</a>
         <a href='/contact'>Contact</a>*/}
         <Link to='/'>Home</Link>
         <Link to='/about'>About</Link>
         <Link to='/contact'>Contact</Link>
         

      </div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}

export default App
