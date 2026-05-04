import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Record = () => {
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '12px', textAlign: 'center' }}>
        <h2>Registro de Usuario</h2>
        <p>Formulario de registro (en desarrollo)</p>
        <p>Ya tienes cuenta? <Link to="/login">Inicia sesion aqui</Link></p>
      </div>
      <Footer />
    </>
  )
}

export default Record