import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Start from './pages/Start'
import Products from './pages/Products'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Record from './pages/Record'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/products" element={<Products />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/record" element={<Record />} />
    </Routes>
  )
}

export default App