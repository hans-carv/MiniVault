import React, { useState } from 'react';
import EventList from './EventList';
import TicketSelector from './TicketSelecto'; 
import Swal from 'sweetalert2';
import './Presentacion.css';

const Presentaciones = () => {
  // estado para saber que evento selecciono el usuario
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
  };

  const handleCompletePurchase = (data) => {
    // configuracion de la alerta pequeña tipo toast
    Swal.fire({
      toast: true,
      position: 'top-end', // sale en la esquina superior derecha
      icon: 'success',
      title: '¡Compra exitosa!',
      text: `${data.seats.length} entrada(s) para ${data.event.name}`,
      showConfirmButton: false, // sin boton de ok para que se vea limpio
      timer: 4000, // desaparece sola a los 4 segundos
      timerProgressBar: true,
      background: '#ffffff',
      color: '#333',
      iconColor: '#000',
      // pausa el tiempo si pasas el mouse por encima
      didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
      }
    });

    // volvemos a la lista de eventos
    setSelectedEvent(null); 
  };

  return (
    <section className="presentaciones">
      <h1 className="view-title">Presentaciones</h1>
      
      {/* validamos si hay evento seleccionado para cambiar de vista */}
      {!selectedEvent ? (
        <EventList onSelect={handleSelectEvent} />
      ) : (
        <TicketSelector 
           event={selectedEvent} 
           onPurchase={handleCompletePurchase}
           onCancel={() => setSelectedEvent(null)}
        />
      )}
    </section>
  );
};

export default Presentaciones;