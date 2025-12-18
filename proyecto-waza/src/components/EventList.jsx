import React, { useState, useEffect } from 'react';
import EventCard from './EventCard';
import './EventList.css'; 

const EventList = ({ onSelect }) => {
  // estados para manejar la data y la interfaz
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/presentaciones.json');
        // validamos si encontro el archivo
        if (!response.ok) {
          throw new Error('Error al cargar los eventos (404)');
        }
        
        const data = await response.json();
        // retraso artificial para que se note la carga
        setTimeout(() => {
          setEvents(data);
          setLoading(false);
        }, 800);

      } catch (err) {
        console.error(err);
        // guardamos el error para mostrarlo en pantalla
        setError('No se pudieron cargar los eventos. Verifique su conexión.');
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // pantalla de carga
  if (loading) {
    return (
      <div className="estado-contenedor">
        <h2>Cargando eventos...</h2>
      </div>
    );
  }

  // pantalla de error con boton de recarga
  if (error) {
    return (
      <div className="estado-contenedor mensaje-error">
        <h2>⚠️ Ups, algo salió mal</h2>
        <p>{error}</p>
        
        <button 
          className="btn-reintentar"
          onClick={() => window.location.reload()} 
        >
          Intentar de nuevo
        </button>
      </div>
    );
  }

  // si todo salio bien mostramos la lista
  return (
    <div className="event-list">
      {events.map(event => (
        <EventCard
          key={event.id}
          event={event}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default EventList;