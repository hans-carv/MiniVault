import React from 'react';
import './GaleriaP.css';

const GaleriaP = () => {
  // lista de todas las rutas de las imagenes para el muro
  const images = [
    '/store/Imagenes/inscripcionesmenu/adultos1.jpg',
    '/store/Imagenes/inscripcionesmenu/infantiles1.jpg',
    '/store/Imagenes/Galeria/galeria1.jpg',
    '/store/Imagenes/Galeria/galeria2.jpg',
    '/store/Imagenes/Galeria/galeria3.jpg',
    '/store/Imagenes/Galeria/galeria4.jpg',
    '/store/Imagenes/Galeria/galeria5.jpg',
    '/store/Imagenes/Galeria/galeria6.jpg',
    '/store/Imagenes/Galeria/galeria7.jpg',
    '/store/Imagenes/Galeria/galeria8.jpg',
    '/store/Imagenes/Galeria/galeria9.jpg',
    '/store/Imagenes/Galeria/galeria10.jpg',
    '/store/Imagenes/Galeria/galeria11.jpg',
    '/store/Imagenes/Galeria/galeria17.jpg',
    '/store/Imagenes/Galeria/galeria12.jpg',
    '/store/Imagenes/Galeria/galeria13.jpg',
    '/store/Imagenes/Galeria/galeria14.jpg',
    '/store/Imagenes/Galeria/galeria15.jpg',
    '/store/Imagenes/Galeria/galeria16.jpg',
    '/store/Imagenes/Galeria/galeria18.jpg',
    '/store/Imagenes/Galeria/galeria19.jpg',
    '/store/Imagenes/Galeria/galeria21.jpg',
    '/store/Imagenes/Galeria/galeria22.jpg',
    '/store/Imagenes/Galeria/galeria2.jpg',
    '/store/Imagenes/Galeria/galeria20.jpg',
    '/store/Imagenes/Galeria/galeria23.jpg',
    '/store/Imagenes/Galeria/galeria24.jpg',
    '/store/Imagenes/Galeria/galeria25.jpg',
    '/store/Imagenes/Galeria/galeria26.jpg',
    '/store/Imagenes/Galeria/galeria27.jpg'
  ];

  return (
    <section className="masonry-gallery">
      {/* recorremos el array y creamos una tarjeta para cada foto */}
      {images.map((image, index) => (
        <div key={index} className="photo">
          <img src={image} alt={`Galería ${index}`} />
        </div>
      ))}
    </section>
  );
};

export default GaleriaP;