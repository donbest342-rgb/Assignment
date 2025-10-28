import { useState } from 'react'
import './App.css'
import Nav from './component/Nav.jsx'
import Space from './component/jfjdhffjhv.jsx'
import Home from './Pages/Home.jsx'
import { Routes, Route } from 'react-router-dom'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import UsersList from './Pages/Users.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav />
    <Space />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/users' element={<UsersList />} />
      </Routes>
      
    </>
  )
}

export default App
