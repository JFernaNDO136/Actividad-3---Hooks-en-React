import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const Admin_Users = () => {
  return (
    <>
      <Navbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Gestion de Usuarios</h2>
        <p>Lista de usuarios registrados en el sistema</p>
        
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#e94560', color: 'white' }}>
                <th style={{ padding: '10px' }}>ID</th>
                <th style={{ padding: '10px' }}>Nombre</th>
                <th style={{ padding: '10px' }}>Email</th>
                <th style={{ padding: '10px' }}>Rol</th>
                <th style={{ padding: '10px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>1</td>
                <td style={{ padding: '10px' }}>Administrador</td>
                <td style={{ padding: '10px' }}>admin@motoplanet.com</td>
                <td style={{ padding: '10px' }}>Admin</td>
                <td style={{ padding: '10px' }}>
                  <button>Editar</button>
                  <button>Eliminar</button>
                </td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>2</td>
                <td style={{ padding: '10px' }}>Juan Perez</td>
                <td style={{ padding: '10px' }}>juan@email.com</td>
                <td style={{ padding: '10px' }}>Usuario</td>
                <td style={{ padding: '10px' }}>
                  <button>Editar</button>
                  <button>Eliminar</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Admin_Users