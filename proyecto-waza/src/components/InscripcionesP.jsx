import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; 
import Swal from 'sweetalert2';
import './Inscripciones.css'; 

const InscripcionesP = () => {
  const location = useLocation();
  const navigate = useNavigate();

  //  logica para el carrusel automatico ---
  const images = [
    "/store/Imagenes/carrusel_horizontal/horizontalCochala.jpg", 
    "/store/Imagenes/Galeria/galeria10.jpg",
    "/store/Imagenes/Galeria/galeria6.jpg"
  ];
  
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    // cambia la imagen solita cada 3 segundos
    const interval = setInterval(() => {
      setCurrentImgIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); 
    return () => clearInterval(interval);
  }, []);

  // ---  logica del formulario ---
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    elenco: ''
  });

  // si viene del home con un elenco elegido, lo seleccionamos solo
  useEffect(() => {
    if (location.state && location.state.elencoPreseleccionado) {
      setFormData(prev => ({ ...prev, elenco: location.state.elencoPreseleccionado }));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // alerta waza
    Swal.fire({
      toast: true,           
      position: 'top-end',   
      icon: 'success',
      title: '¡Inscripción enviada!',
      text: `Te esperamos en el grupo ${formData.elenco}`,
      showConfirmButton: false,  
      timer: 3000,               
      timerProgressBar: true,    
      background: '#ffffff',
      color: '#333',
      iconColor: '#28a745'
    }).then(() => {
        // despues de 3 segundos volvemos al inicio
        navigate('/'); 
    });
  };

  return (
    <div className="layout-inscripciones">
      
      {/* carrusel automatico */}
      <div className="carousel-column">
        <div className="carousel-frame">
            <img 
              src={images[currentImgIndex]} 
              alt="Galería Inscripciones" 
              className="carousel-img"
            />
            <div className="carousel-overlay">
              <h3>¡Únete a nosotros!</h3>
              <p>Vive la experiencia de la danza.</p>
            </div>
        </div>
      </div>

      {/* formulario de registro */}
      <div className="form-column">
        <div className="inscripcion-card">
          <h2>Inscripciones 2025</h2>
          <p>Completa tus datos para reservar tu plaza.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre Completo:</label>
              <input type="text" name="nombre" required value={formData.nombre} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Correo:</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} />
            </div>
            
             <div className="form-group">
              <label>Teléfono:</label>
              <input type="tel" name="telefono" required value={formData.telefono} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Elenco:</label>
              <select name="elenco" value={formData.elenco} onChange={handleChange} required className="select-elenco">
                <option value="" disabled>-- Elige --</option>
                <option value="Infantiles">Infantiles</option>
                <option value="Juveniles">Juveniles</option>
                <option value="Adultos">Adultos</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">Enviar</button>
          </form>
        </div>
      </div>

    </div>
  );
};

export default InscripcionesP;