import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const Admin_Product = () => {
  return (
    <>
      <Navbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Gestion de Productos</h2>
        
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <h3>Lista de Productos</h3>
          
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#e94560', color: 'white' }}>
                <th style={{ padding: '10px' }}>Producto</th>
                <th style={{ padding: '10px' }}>Precio</th>
                <th style={{ padding: '10px' }}>Stock</th>
                <th style={{ padding: '10px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>Casco LS2</td>
                <td style={{ padding: '10px' }}>$185,000</td>
                <td style={{ padding: '10px' }}>12</td>
                <td style={{ padding: '10px' }}>
                  <button style={{ marginRight: '5px' }}>Editar</button>
                  <button>Eliminar</button>
                </td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>Guantes Alpinestars</td>
                <td style={{ padding: '10px' }}>$79,900</td>
                <td style={{ padding: '10px' }}>15</td>
                <td style={{ padding: '10px' }}>
                  <button style={{ marginRight: '5px' }}>Editar</button>
                  <button>Eliminar</button>
                </td>
              </tr>
            </tbody>
          </table>
          
          <button style={{ marginTop: '20px', padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Agregar Nuevo Producto
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Admin_Product