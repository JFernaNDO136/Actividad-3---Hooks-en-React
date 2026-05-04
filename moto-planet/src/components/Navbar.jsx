import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={{ background: '#1a1a2e', padding: '15px 20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ margin: 0, color: '#e94560' }}>MotoPlanet</h2>
        
        <div style={{ display: 'flex', gap: '25px' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Inicio</Link>
          <Link to="/products" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Productos</Link>
          <Link to="/contact" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Contacto</Link>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Login</Link>
          <Link to="/record" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Registro</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar