import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const Admin_Inventory = () => {
  return (
    <>
      <Navbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Gestion de Inventario</h2>
        <p>Control de stock y alertas de productos con stock bajo</p>
        
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <h3>Alertas de Stock Bajo</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#ffc107', color: 'black' }}>
                <th style={{ padding: '10px' }}>Producto</th>
                <th style={{ padding: '10px' }}>Stock Actual</th>
                <th style={{ padding: '10px' }}>Stock Minimo</th>
                <th style={{ padding: '10px' }}>Accion</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '10px' }}>Kit Herramientas</td>
                <td style={{ padding: '10px', color: 'red' }}>8</td>
                <td style={{ padding: '10px' }}>10</td>
                <td style={{ padding: '10px' }}><button>Reabastecer</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Admin_Inventory