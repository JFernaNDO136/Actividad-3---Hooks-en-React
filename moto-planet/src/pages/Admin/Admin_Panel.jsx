import React, { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const Admin_Panel = () => {
  const navigate = useNavigate()

  // useEffect se ejecuta al abrir el panel (una sola vez)
  useEffect(() => {
    // Verifico si el usuario es administrador
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')
    
    // Si NO es admin, lo envio al login
    if (usuario.rol !== 'admin') {
      navigate('/login')
    }
  }, [])  // Se ejecuta una sola vez

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: '30px auto', padding: '20px' }}>
        <h2>Panel de Administrador</h2>
        
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
          <Link to="/admin/productos" style={{ display: 'block', padding: '10px', margin: '10px 0', background: '#e94560', color: 'white', textDecoration: 'none', borderRadius: '6px', textAlign: 'center' }}>
            Gestionar Productos
          </Link>
          <Link to="/admin/inventario" style={{ display: 'block', padding: '10px', margin: '10px 0', background: '#e94560', color: 'white', textDecoration: 'none', borderRadius: '6px', textAlign: 'center' }}>
            Gestionar Inventario
          </Link>
          <Link to="/admin/usuarios" style={{ display: 'block', padding: '10px', margin: '10px 0', background: '#e94560', color: 'white', textDecoration: 'none', borderRadius: '6px', textAlign: 'center' }}>
            Gestionar Usuarios
          </Link>
          <Link to="/admin/pedidos" style={{ display: 'block', padding: '10px', margin: '10px 0', background: '#e94560', color: 'white', textDecoration: 'none', borderRadius: '6px', textAlign: 'center' }}>
            Gestionar Pedidos
          </Link>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Admin_Panel