import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Login = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const navigate = useNavigate()

  const onSubmit = (data) => {
    console.log('Datos login:', data)
    if (data.email === 'admin@motoplanet.com' && data.password === 'admin123') {
      localStorage.setItem('usuario', JSON.stringify({ email: data.email, rol: 'admin' }))
      alert('Login exitoso')
      reset()
      navigate('/admin')
    } else {
      alert('Credenciales incorrectas. Usa: admin@motoplanet.com / admin123')
    }
  }

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '12px' }}>
        <h2 style={{ textAlign: 'center' }}>Iniciar Sesion</h2>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          
          <div style={{ marginBottom: '20px' }}>
            <label>Email *</label>
            <input type="email" placeholder="admin@motoplanet.com" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              {...register("email", { required: "Email obligatorio", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email invalido" } })}
            />
            {errors.email && <span style={{ color: 'red' }}>{errors.email.message}</span>}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label>Contraseña *</label>
            <input type="password" placeholder="admin123" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              {...register("password", { required: "Contraseña obligatoria", minLength: { value: 4, message: "Minimo 4 caracteres" } })}
            />
            {errors.password && <span style={{ color: 'red' }}>{errors.password.message}</span>}
          </div>
          
          <button type="submit" style={{ background: '#e94560', color: 'white', padding: '12px', width: '100%', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Ingresar
          </button>
        </form>
        
        <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '8px', marginTop: '20px', textAlign: 'center' }}>
          <p><strong>Datos de prueba:</strong></p>
          <p>Email: admin@motoplanet.com</p>
          <p>Contraseña: admin123</p>
        </div>
        
        <p style={{ textAlign: 'center', marginTop: '20px' }}>No tienes cuenta? <Link to="/record">Registrate</Link></p>
      </div>
      <Footer />
    </>
  )
}

export default Login