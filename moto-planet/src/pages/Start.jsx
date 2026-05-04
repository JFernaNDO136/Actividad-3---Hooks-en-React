import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import UserProfile from '../components/UserProfile'

const Start = () => {
  const navigate = useNavigate()

  const btnStyle = {
    padding: '12px 24px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    margin: '10px',
  }

  return (
    <>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '50px 20px' }}>
        <h1 style={{ fontSize: '48px' }}>MotoPlanet</h1>
        <p style={{ fontSize: '18px' }}>Demo de Hooks en React - Aprendiz SENA</p>
        
        <div style={{ background: '#f0f0f0', padding: '30px', borderRadius: '15px', maxWidth: '600px', margin: '30px auto' }}>
          <h2>1. Demostracion: useNavigate</h2>
          <p>Que hace? Cambia de pagina SIN recargar el navegador</p>
          <p>Como se usa? const navigate = useNavigate(); navigate('/ruta')</p>
          
          <button onClick={() => navigate('/products')} style={btnStyle}>
            Ver Productos
          </button>
          <button onClick={() => navigate('/contact')} style={btnStyle}>
            Contacto
          </button>
          <button onClick={() => navigate('/login')} style={btnStyle}>
            Iniciar Sesion
          </button>
          
          <p>Prueba: Haz clic en cualquier boton. La pagina cambia instantaneamente sin recargar.</p>
        </div>

        <div style={{ background: '#e8f4f8', padding: '30px', borderRadius: '15px', maxWidth: '600px', margin: '30px auto' }}>
          <h2>2. Demostracion: useState</h2>
          <p>El componente UserProfile usa useState para guardar datos</p>
          <p>Escribe algo en el input y observa como cambia la pantalla</p>
          
          <UserProfile />
        </div>

        <div style={{ background: '#fff3cd', padding: '30px', borderRadius: '15px', maxWidth: '600px', margin: '30px auto' }}>
          <h2>3. Demostracion: useEffect</h2>
          <p>En la pagina de Productos veras useEffect en accion</p>
          <p>Haz clic en "Ver Productos" y observa:</p>
          <ul style={{ textAlign: 'left' }}>
            <li>Aparece "Cargando productos..." por 2 segundos</li>
            <li>Luego se muestran los productos</li>
            <li>Abre la consola (F12) para ver los mensajes de useEffect</li>
          </ul>
          <button onClick={() => navigate('/products')} style={btnStyle}>
            Ir a ver useEffect
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Start