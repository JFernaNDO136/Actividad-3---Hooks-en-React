import React, { useState } from 'react'

const UserProfile = () => {
  const [nombre, setNombre] = useState('')
  const [mensaje, setMensaje] = useState('')

  const actualizarNombre = (e) => {
    const nuevoNombre = e.target.value
    setNombre(nuevoNombre)
    setMensaje(`Hola ${nuevoNombre}! Bienvenido a MotoPlanet`)
  }

  return (
    <div style={{ background: '#f0f0f0', padding: '20px', borderRadius: '12px', margin: '20px 0', textAlign: 'center' }}>
      <h3>Demostracion de useState</h3>
      <p>Escribe tu nombre en el input:</p>
      <input 
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={actualizarNombre}
        style={{ padding: '10px', width: '80%', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '15px' }}
      />
      {mensaje && (
        <div style={{ background: '#d4edda', padding: '10px', borderRadius: '8px', color: '#155724' }}>
          {mensaje}
        </div>
      )}
      <div style={{ background: '#e8f4f8', padding: '10px', borderRadius: '8px', marginTop: '15px', textAlign: 'left' }}>
        <p><strong>Estado actual:</strong></p>
        <p>nombre = "{nombre || '(vacio)'}"</p>
        <p>mensaje = "{mensaje || '(vacio)'}"</p>
        <p>Explicacion: Cada letra que escribes ejecuta setNombre() y React actualiza la pantalla</p>
      </div>
    </div>
  )
}

export default UserProfile