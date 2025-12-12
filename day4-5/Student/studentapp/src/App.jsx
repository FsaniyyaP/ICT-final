import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Ta from './components/Ta'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <NavBar />
      <Routes>
        <Route path='/ad' element={<Login />} />
        <Route path='/vi' element={<Ta />} />
      
     </Routes>
    </>
  )
}

export default App
