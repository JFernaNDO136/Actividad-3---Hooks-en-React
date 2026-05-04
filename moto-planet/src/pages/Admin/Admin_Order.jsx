import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const Admin_Order = () => {
  return (
    <>
      <Navbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Gestion de Pedidos</h2>
        <p>Ver y actualizar estados de pedidos de los clientes</p>
        
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#e94560', color: 'white' }}>
                <th style={{ padding: '10px' }}>Pedido ID</th>
                <th style={{ padding: '10px' }}>Cliente</th>
                <th style={{ padding: '10px' }}>Fecha</th>
                <th style={{ padding: '10px' }}>Total</th>
                <th style={{ padding: '10px' }}>Estado</th>
                <th style={{ padding: '10px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>#001</td>
                <td style={{ padding: '10px' }}>Juan Perez</td>
                <td style={{ padding: '10px' }}>04/05/2026</td>
                <td style={{ padding: '10px' }}>$185,000</td>
                <td style={{ padding: '10px' }}>Pendiente</td>
                <td style={{ padding: '10px' }}>
                  <select>
                    <option>Pendiente</option>
                    <option>Enviado</option>
                    <option>Entregado</option>
                    <option>Cancelado</option>
                  </select>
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

export default Admin_Order