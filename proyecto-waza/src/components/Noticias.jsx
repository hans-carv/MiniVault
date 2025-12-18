import React, { useState, useEffect } from 'react';
import ScrollStack, { ScrollStackItem } from './ScrollStack'; 
import './ScrollStack.css';

function Noticias() {
  // estados para manejar la info y la pantalla de carga
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // le damos un tiempito falso (nosotros lo podemos ajustar) para que se vea el loading
    setTimeout(() => {
      fetch('/noticias.json')
        .then((response) => {
          // si no responde bien chau
          if (!response.ok) {
            throw new Error('No se pudieron cargar las noticias (Archivo no encontrado)');
          }
          return response.json();
        })
        .then((data) => {
          // si todo sale bien guardamos y quitamos el loading
          setNoticias(data); 
          setLoading(false); 
        })
        .catch((err) => {
          // aqui mostramos que fue lo que causo el error
          console.error("Error detectado:", err);
          setError(err.message);
          setLoading(false);
        });
    }, 2000); 
  }, []);

  // si hubo error mostramos esta pantalla roja
  if (error) {
    return (
      <div className="noticias-status-container error-mode">
        <h2>⚠️ Ups, hubo un problema</h2>
        <p>{error}</p>
        
        {/* boton para recargar la pagina a la fuerza */}
        <button 
          className="btn-retry"
          onClick={() => window.location.reload()} 
        >
          Intentar de nuevo
        </button>
      </div>
    );
  }
  
  // mientras carga mostramos el mensajaso
  if (loading) {
    return (
      <div className="noticias-status-container">
        <h2>Cargando novedades...</h2>
      </div>
    );
  }

  // si todo cargo bien mostramos la lista de noticias
  return (
    <ScrollStack>
      {noticias.map((item) => (
        <ScrollStackItem key={item.id}>
           <div className="split-card-layout">
              <div className="card-left-image">
                <img src={item.imagen} alt={item.titulo} />
              </div>
              <div className="card-right-text">
                <h2>{item.titulo}</h2>
                <p>{item.descripcion}</p>
              </div>
           </div>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}

export default Noticias;