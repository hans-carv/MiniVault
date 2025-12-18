import React from 'react';
import './SobreIdentidades.css';

const SobreIdentidades = () => {
  
  // lista de los maestros para la galeria
  const historias = [
    {
      id: 1,
      titulo: "Mayck",
      desc: "Cada movimiento cuenta una historia de nuestra tierra.",
      img: "/store/Imagenes/profes/maic.jpg"
    },
    {
      id: 2,
      titulo: "Moira",
      desc: "Llevamos el folklore boliviano en la sangre.",
      img: "/store/Imagenes/profes/moira.jpg"
    },
    {
      id: 3,
      titulo: "Kenny",
      desc: "Más que un grupo, somos una familia unida por la danza.",
      img: "/store/Imagenes/profes/kenny.jpg"
    },
    {
      id: 4,
      titulo: "Sofia",
      desc: "Formando nuevas generaciones de artistas.",
      img: "/store/Imagenes/profes/sofia.jpg"
    }
  ];

  // informacion de los viajes (estilo revista)
  const bloques = [
    {
      id: 1,
      titulo: "SOMOS BOLIVIA",
      subtitulo: "Viaje a Ecuador",  
      texto: "Orgullosos de llevar nuestra tricolor por el mundo y hacer que nuestro país quede en lo alto.",
      img: "/store/Imagenes/viajes/viajeEcuador.jpg", 
      alineacion: "izquierda" 
    },
    {
      id: 2,
      titulo: "ESPARCIENDO NUESTRA CULTURA",
      subtitulo: "Viaje a Brasil",
      texto: "El 5 de septiembre nuestro ballet mostró nuestras danzas a pequeños entusiastas brasileños, que los recibieron con fervor.",
      img: "/store/Imagenes/viajes/BrasilF.jpg", 
      alineacion: "derecha" 
    },
    {
      id: 3,
      titulo: "LA ESENCIA DE LA EXCELENCIA",
      subtitulo: "Viaje a Tarija",  
      texto: "El ballet fue condecorado como elenco destacado, por su participación en el Festival ¨Tarija Danza Viva¨",
      img: "/store/Imagenes/viajes/viajeTarija.jpg", 
      alineacion: "izquierda" 
    }
  ];

  return (
    <div className="sobre-page-container">
      
      {/* parte 1: logo e historia */}
      <section className="historia-section">
        <div className="historia-container">
          
          <div className="logo-box">
            <div className="logo-circle">
              <img 
                src="/store/Imagenes/logaso.png" 
                alt="Logo Identidades" 
                className="main-logo"
              />
            </div>
          </div>

          <div className="text-box">
            <span className="subtitle">Nuestra Historia</span>
            <h2>Identidades Estudio de Danza</h2>
            <div className="divider"></div>
            
            <p>
              Institución privada, reconocida por la Sociedad de Arte de Bolivia, dedicada a la formación de niños, jóvenes y adultos en el arte de la danza folklórica.
            </p>
            <p>
              A lo largo de los años, hemos pisado escenarios nacionales e internacionales, 
              llevando con orgullo la tricolor y demostrando que la tradición no es el pasado, 
              sino el fuego que nos impulsa hacia el futuro.
            </p>
          </div>

        </div>
      </section>

      {/* parte 2: galeria de maestros */}
      <section className="creative-section">
        <h2 className="creative-title">Nuestros Maestros</h2>
        
        <div className="gallery-container">
          {historias.map((item) => (
            <div key={item.id} className="gallery-card">
              <img src={item.img} alt={item.titulo} />
              
              <div className="card-content">
                <h3>{item.titulo}</h3>
                <p>{item.desc}</p>
              </div>
              
              <div className="card-shadow"></div>
            </div>
          ))}
        </div>
      </section>

      {/* parte 3: viajes */}
      <section className="vision-section">
        <h2 className="section-header">Cruzando Horizontes</h2>
        
        <div className="vision-container">
          {bloques.map((bloque) => (
            <div key={bloque.id} className={`art-row ${bloque.alineacion}`}>
              
              {/* imagen del viaje */}
              <div className="art-image-box">
                <img src={bloque.img} alt={bloque.titulo} />
                <div className="marco-decorativo"></div>
              </div>

              {/* texto descriptivo */}
              <div className="art-text-box">
                <span className="art-subtitle">{bloque.subtitulo}</span>
                <h3>{bloque.titulo}</h3>
                <div className="art-line"></div>
                <p>{bloque.texto}</p>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default SobreIdentidades;