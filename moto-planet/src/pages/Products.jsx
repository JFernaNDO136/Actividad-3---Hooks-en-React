import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log('useEffect: Cargando productos...')
    
    const timer = setTimeout(() => {
      const productsData = [
        { id: 1, nombre: 'Casco Integral LS2', precio: 185000, stock: 12 },
        { id: 2, nombre: 'Guantes Alpinestars', precio: 79900, stock: 15 },
        { id: 3, nombre: 'Chaleco Reflectivo', precio: 45000, stock: 14 },
        { id: 4, nombre: 'Kit Herramientas', precio: 62000, stock: 8 },
      ]
      
      setProducts(productsData)
      setLoading(false)
      
      console.log('Productos cargados:', productsData.length)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ textAlign: 'center', padding: '80px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #e94560',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h2>Cargando productos...</h2>
          <p>useEffect esta simulando una espera de 2 segundos</p>
          <p>Abre la consola (F12) para ver los mensajes</p>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Nuestros Productos</h2>
        
        <div style={{ background: '#d4edda', padding: '15px', borderRadius: '8px', marginBottom: '30px' }}>
          <p><strong>Demostracion de hooks en esta pagina</strong></p>
          <p>useState: Guarda products y loading en memoria</p>
          <p>useEffect: Se ejecuta automaticamente al abrir la pagina</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '20px' 
        }}>
          {products.map(product => (
            <ProductCard key={product.id} producto={product} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Products