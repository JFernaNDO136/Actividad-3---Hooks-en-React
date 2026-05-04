import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm()
  const navigate = useNavigate()
  const nombreEscrito = watch('nombre')

  const onSubmit = (data) => {
    console.log('Datos:', data)
    localStorage.setItem('contacto_form', JSON.stringify(data))
    alert(`Gracias ${data.nombre}, mensaje enviado`)
    reset()  // limpia el formulario
    setTimeout(() => navigate('/'), 2000)  // redirige al home
  }

  return (
    <div style={{ background: 'white', padding: '25px', borderRadius: '12px' }}>
      <h3>Formulario de Contacto</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <div style={{ marginBottom: '20px' }}>
          <label>Nombre *</label>
          <input type="text" placeholder="Tu nombre" style={{ width: '100%', padding: '10px' }}
            {...register("nombre", { required: "Nombre obligatorio", minLength: { value: 3, message: "Minimo 3 caracteres" } })}
          />
          {errors.nombre && <span style={{ color: 'red' }}>{errors.nombre.message}</span>}
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label>Email *</label>
          <input type="email" placeholder="tu@email.com" style={{ width: '100%', padding: '10px' }}
            {...register("correo", { required: "Email obligatorio", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email invalido" } })}
          />
          {errors.correo && <span style={{ color: 'red' }}>{errors.correo.message}</span>}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Contraseña *</label>
          <input type="password" placeholder="Tu contraseña" style={{ width: '100%', padding: '10px' }}
            {...register("password", { required: "Contraseña obligatoria", minLength: { value: 6, message: "Minimo 6 caracteres" } })}
          />
          {errors.password && <span style={{ color: 'red' }}>{errors.password.message}</span>}
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label>Mensaje *</label>
          <textarea rows="4" placeholder="Escribe tu mensaje" style={{ width: '100%', padding: '10px' }}
            {...register("mensaje", { required: "Mensaje obligatorio", minLength: { value: 10, message: "Minimo 10 caracteres" } })}
          ></textarea>
          {errors.mensaje && <span style={{ color: 'red' }}>{errors.mensaje.message}</span>}
        </div>
        
        <button type="submit" style={{ background: '#e94560', color: 'white', padding: '12px', width: '100%', border: 'none', borderRadius: '5px' }}>
          Enviar Mensaje
        </button>
      </form>
      
      {nombreEscrito && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#f0f0f0', borderRadius: '8px' }}>
          Escribiendo: {nombreEscrito}
        </div>
      )}
    </div>
  )
}

export default ContactForm