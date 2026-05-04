import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'

const Contact = () => {
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
        <h2 style={{ textAlign: 'center' }}>Contactanos</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
          
          <div style={{ background: '#f8f9fa', padding: '25px', borderRadius: '12px' }}>
            <h3>Informacion</h3>
            <p><strong>Direccion:</strong> Cra 8 #8-39, Popayan</p>
            <p><strong>Telefono:</strong> +57 312 345 6789</p>
            <p><strong>Email:</strong> motoplanetpopayan@gmail.com</p>
            <p><strong>Horarios:</strong> Lun-Sab 8:30 AM - 6:30 PM</p>
            <p><strong>Domingo:</strong> 10:00 AM - 1:00 PM</p>
          </div>
          
          <ContactForm />
          
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Contact