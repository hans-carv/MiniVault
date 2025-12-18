import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  // datasos
  const grupos = [
    { 
      nombre: 'Infantiles', 
      clase: 'infantil', 
      imgNormal: '/store/Imagenes/inscripcionesmenu/infantiles1.jpg', 
      imgHover: '/store/Imagenes/inscripcionesmenu/infantiles2.jpg' 
    },
    { 
      nombre: 'Juveniles', 
      clase: 'juvenil', 
      imgNormal: '/store/Imagenes/inscripcionesmenu/juveniles1.jpg', 
      imgHover: '/store/Imagenes/inscripcionesmenu/juvenilxd.jpg' 
    },
    { 
      nombre: 'Adultos', 
      clase: 'adulto', 
      imgNormal: '/store/Imagenes/inscripcionesmenu/adultos1.jpg', 
      imgHover: '/store/Imagenes/inscripcionesmenu/adultos2.jpg' 
    },
  ];

  const banderasData = [
    { nombre: "lapaz", imgBandera: "/store/Imagenes/banderas/lapaz.jpg", video: "/store/Videos/videosbaile/wakas.mp4", fondo: "/store/Imagenes/ciudades/LaPaz.jpg" },
    { nombre: "santacruz", imgBandera: "/store/Imagenes/banderas/SantaCruz.jpg", video: "/store/Videos/videosbaile/transnohcador.mp4", fondo: "/store/Imagenes/ciudades/SantaCruz.jpg" },
    { nombre: "oruro", imgBandera: "/store/Imagenes/banderas/oruro.jpg", video: "/store/Videos/videosbaile/diablada.mp4", fondo: "/store/Imagenes/ciudades/Oruro.jpg" },
    { nombre: "chuquisaca", imgBandera: "/store/Imagenes/banderas/sucre.jpg", video: "/store/Videos/videosbaile/pujllay.mp4", fondo: "/store/Imagenes/ciudades/chuquisaca.webp" },
    { nombre: "cochabamba", imgBandera: "/store/Imagenes/banderas/cochabamba.jpg", video: "/store/Videos/videosbaile/raqaypampa.mp4", fondo: "/store/Imagenes/ciudades/Cochabamba.png" },
    { nombre: "potosi", imgBandera: "/store/Imagenes/banderas/potosi.jpg", video: "/store/Videos/videosbaile/jalqas.mp4", fondo: "/store/Imagenes/ciudades/Potosi.jpg" },
    { nombre: "pando", imgBandera: "/store/Imagenes/banderas/pando.jpg", video: "/store/Videos/videosbaile/chovena.mp4", fondo: "/store/Imagenes/ciudades/Pando.jpg" },
    { nombre: "beni", imgBandera: "/store/Imagenes/banderas/beni.jpg", video: "/store/Videos/videosbaile/macheteros.mp4", fondo: "/store/Imagenes/ciudades/Beni.jpeg" },
    { nombre: "tarija", imgBandera: "/store/Imagenes/banderas/tarija.jpg", video: "/store/Videos/videosbaile/chapaquitas.mp4", fondo: "/store/Imagenes/ciudades/Tarija.webp" }
  ];

  const hImgs = [
    "/store/Imagenes/carrusel_horizontal/horizontalQhonqhota.jpg",
    "/store/Imagenes/carrusel_horizontal/horizontalPhatitan.jpg",
    "/store/Imagenes/carrusel_horizontal/hohrizontalCamba2.jpg",
    "/store/Imagenes/carrusel_horizontal/horizontalWakas.jpg",
    "/store/Imagenes/carrusel_horizontal/horizontalCochala.jpg",
    "/store/Imagenes/carrusel_horizontal/horizontalLakitas.jpg"
  ];

  const vImgs = [
    "/store/Imagenes/carrusel_vertical/verticalAdultos.jpg",
    "/store/Imagenes/carrusel_vertical/verticalAngel.jpg",
    "/store/Imagenes/carrusel_vertical/verticalMoreno.jpg",
    "/store/Imagenes/carrusel_vertical/verticalCamba.jpg",
    "/store/Imagenes/carrusel_vertical/verticalPhatitan.jpg",
    "/store/Imagenes/carrusel_vertical/verticalDiablada.jpg"
  ];

  // --- estados de la bandera ---
  const [activeFlag, setActiveFlag] = useState("lapaz");
  const [currentVideo, setCurrentVideo] = useState(banderasData[0].video);
  const [currentBg, setCurrentBg] = useState(banderasData[0].fondo);
  const [mensajeContador, setMensajeContador] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  
  const textRef = useRef(null);
  const fechaEvento = new Date("2025-12-29");

  // --- funciones de navegacion ---
  const irAInscripcion = (nombreGrupo) => {
    navigate('/inscripciones', { state: { elencoPreseleccionado: nombreGrupo } });
  };
  const irAPresentaciones = () => navigate('/presentaciones');
  const irAGaleria = () => navigate('/galeria');

  const handleFlagClick = (bandera) => {
    setActiveFlag(bandera.nombre);
    setCurrentVideo(bandera.video);
    setCurrentBg(bandera.fondo);
  };

  // --- loop infinito del carrusel---
  const renderCarruselItems = (imagenes, tipo) => {
    // Duplicamos 4 veces para el efecto infinito 
    const itemsInfinitos = [...imagenes, ...imagenes, ...imagenes, ...imagenes];
    return (
      <>
        {itemsInfinitos.map((img, i) => (
          <div key={`${tipo}-${i}`} className={`foto-container ${tipo}`}>
            <img src={img} alt={`galeria-${i}`} loading="lazy" />
          </div>
        ))}
      </>
    );
  };

  
  // Contador
  useEffect(() => {
    const actualizarContador = () => {
      const hoy = new Date();
      const diferencia = fechaEvento - hoy;
      const diasFaltan = Math.ceil(diferencia / (1000 * 60 * 60 * 24));

      if (diasFaltan > 0) setMensajeContador(`Faltan ${diasFaltan} días para el evento.`);
      else if (diasFaltan === 0) setMensajeContador("🎊 ¡El evento es hoy!");
      else setMensajeContador("El evento ya pasó.");
    };
    actualizarContador();
    const intervalo = setInterval(actualizarContador, 1000 * 60 * 60 * 24);
    return () => clearInterval(intervalo);
  }, []);

  // Animación de Texto 
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    
    if (textRef.current) observer.observe(textRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-container">
      
      {/* 1 video */}
      <div className="video">
        <video src="/store/Videos/tradiciones.mp4" autoPlay muted loop playsInline />
      </div>

      {/* 2 frase  */}
      <section className="informacion">
        <h2 ref={textRef} className={isVisible ? "replay-animation" : ""}>
          Disciplina en el cuerpo, pasión en el alma y Bolivia en el corazón
        </h2>
      </section>

      {/* 3 novedades */}
      <section className="novedades">
        <h2>Novedades</h2>
        <div className="noticias">
          <div className="noticia1">
            <img src="/store/Imagenes/noticias/noticia1.jpg" alt="Día del Peatón" />
            <div className="overlay">
              <h3>Día del Peatón</h3>
              <p>Identidades se presentó este día del peatón en el Stadium Hernando Siles, alegrando el día con una cueca cochala.</p>
            </div>
          </div>
          <div className="noticia1">
            <img src="/store/Imagenes/noticias/noti2.jpg" alt="Feria Mil Colores" />
            <div className="overlay">
              <h3>Feria Mil Colores</h3>
              <p>Participación especial en la feria del prado "Mil colores" celebrando el bicentenario de Bolivia</p>
            </div>
          </div>
          <div className="noticia1">
            <img src="/store/Imagenes/noticias/noticia3.jpg" alt="Festival Costa Rica" />
            <div className="overlay">
              <h3>Costa Rica</h3>
              <p>Identidades brilla representando a Bolivia en el Festival de Folklore en Costa Rica</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 ultima presentacion */}
      <section className="presentacion">
        <h2>Última Presentación</h2>
        <div className="banner">
          <img src="/store/Imagenes/banners/ultimoBanner.jpeg" alt="Banner de presentación" />
          <div className="banner_overlayp">
              <button className="ver_mas_btn" onClick={irAPresentaciones}>Ver más</button>
          </div>
          <div className="contador">{mensajeContador}</div>
        </div>
      </section>

      {/* 5 elencos, e inscripciones */}
      <section className="elencos">
        <h2>Inscríbete a Diversos Elencos</h2>
        <div className="bailes">
          {grupos.map((grupo, index) => (
            <div key={index} className={`cuerpo ${grupo.clase}`}>
              <div className="imagen">
                <img src={grupo.imgNormal} alt={`Imagen ${grupo.nombre}`} className="normal" />
                <img src={grupo.imgHover} alt={`Imagen ${grupo.nombre}`} className="hover" />
                <div className="banner_overlay">
                  <button className="btn_elenco" onClick={() => irAInscripcion(grupo.nombre)}>
                    Inscribirse
                  </button>
                </div>
              </div>
              <p>{grupo.nombre}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 diversidad */}
      <section className="videasos">
        <h2>MOSTRANDO LA DIVERSIDAD</h2>
        <div className="diversidad" style={{ "--fondo": `url('${currentBg}')` }}>
          <div className="botones">
            {banderasData.map((bandera) => (
              <button
                key={bandera.nombre}
                className={`bandera ${activeFlag !== bandera.nombre ? 'oscura' : ''}`}
                onClick={() => handleFlagClick(bandera)}
              >
                <img src={bandera.imgBandera} alt={bandera.nombre} />
              </button>
            ))}
          </div>
          <div className="circulo">
            <div className="marco">
              <video key={currentVideo} src={currentVideo} autoPlay muted loop />
            </div>
          </div>
        </div>
      </section>

      {/* 7 carrusel */}
      <section className="galeria">
        <h2>Galería</h2>
        <div id="carru">
          <div className="carrusel h">
            <div className="track track-left">
              {renderCarruselItems(hImgs, 'h')}
            </div>
          </div>
          <div className="carrusel v">
            <div className="track track-right">
              {renderCarruselItems(vImgs, 'v')}
            </div>
          </div>
          <div className="galeria_overlay">
              <button className="ver_mas_btn" onClick={irAGaleria}>Ver más</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;