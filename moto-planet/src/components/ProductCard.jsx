import React from 'react'

const ProductCard = ({ producto }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '20px', 
      borderRadius: '12px',
      background: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <h3 style={{ color: '#1a1a2e', marginBottom: '10px' }}>{producto.nombre}</h3>
      <p style={{ fontSize: '24px', color: '#e94560', fontWeight: 'bold', margin: '10px 0' }}>
        ${producto.precio.toLocaleString()}
      </p>
      <p style={{ color: producto.stock < 10 ? '#e74c3c' : '#27ae60' }}>
        Stock: {producto.stock} unidades
      </p>
      <button style={{ 
        background: '#e94560', 
        color: 'white', 
        border: 'none', 
        padding: '10px 20px', 
        borderRadius: '6px', 
        cursor: 'pointer',
        width: '100%',
        fontSize: '16px'
      }}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ProductCard