import React from 'react';
import './Presentacion.css';

const EventCard = ({ event, onSelect }) => {
  // sacamos la fecha de hoy y la del evento
  const today = new Date();
  const eventDate = new Date(event.date);

  // reseteamos las horas a cero para comparar solo los dias
  today.setHours(0, 0, 0, 0);
  eventDate.setHours(0, 0, 0, 0);

  // revisamos si la fecha ya paso comparando ambas
  const isPast = eventDate < today;

  const handleClick = () => {
    // si el evento ya paso no dejamos que le den click
    if (!isPast) {
      onSelect(event);
    }
  };

  return (
    <div 
      // si expiro le ponemos la clase especial expired
      className={`event-card ${isPast ? 'expired' : ''}`} 
      onClick={handleClick}
    >
      <img src={event.image} alt="Evento" className="event-image" />
      
      <div className="event-info">
        <h2 className="event-title">{event.name}</h2>
        <p className="event-date">{event.date}</p>
        <p className="event-location">{event.location}</p>
        
        {/* etiquetita roja si ya termino el evento */}
        {isPast && <span className="status-badge">Finalizado</span>}
      </div>
      
      {/* capa oscura encima para que se note que esta deshabilitado */}
      {isPast && <div className="overlay-expired"></div>}
    </div>
  );
};

export default EventCard;