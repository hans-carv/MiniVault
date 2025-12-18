import React, { useState, useEffect } from 'react';

const TicketSelector = ({ event, onPurchase, onCancel }) => {
  const [zones, setZones] = useState({});

  // funcion para leer los asientos guardados en el navegador
  const getSoldSeatsFromDB = () => {
    // leemos la 'base de datos' localstorage, si no hay nada devolvemos objeto vacio
    const db = JSON.parse(localStorage.getItem('tickets_db')) || {};
    // solo devolvemos los asientos de este evento en particular
    return db[event.id] || []; 
  };

  // funcion que crea la cuadricula de asientos
  const createSeats = (rows, cols, zoneName, soldList) => {
    const seats = [];
    let counter = 1;
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        // creamos un id unico tipo 'plantaBaja_1'
        const uniqueID = `${zoneName}_${counter}`;
        
        // revisamos si este asiento esta en la lista de vendidos
        const isOccupied = soldList.includes(uniqueID);

        row.push({ 
          id: counter, 
          label: counter, 
          uniqueID: uniqueID, // guardamos este id para usarlo despues
          selected: false,
          occupied: isOccupied // marcamos si esta ocupado
        });
        counter++;
      }
      seats.push(row);
    }
    return seats;
  };

  useEffect(() => {
    const newZones = {};
    // sacamos los asientos vendidos antes de dibujar nada
    const soldSeats = getSoldSeatsFromDB();

    // generamos las zonas segun lo que tenga el evento
    if (event.zones.includes('PlantaBaja')) {
      newZones.plantaBaja = createSeats(5, 8, 'plantaBaja', soldSeats);
    }
    if (event.zones.includes('PlantaAlta')) {
      newZones.plantaAlta = createSeats(3, 6, 'plantaAlta', soldSeats);
    }
    if (event.zones.includes('Laterales')) {
      newZones.laterales = createSeats(2, 4, 'laterales', soldSeats);
    }
    
    setZones(newZones);
  }, [event]);

  const toggleSeat = (zoneKey, rowIndex, seatIndex) => {
    // si el asiento esta ocupado no hacemos nada
    if (zones[zoneKey][rowIndex][seatIndex].occupied) return;

    // actualizamos el estado para marcar/desmarcar seleccion
    setZones(prevZones => ({
      ...prevZones,
      [zoneKey]: prevZones[zoneKey].map((row, r) => {
        if (r !== rowIndex) return row; 
        return row.map((seat, c) => {
          if (c !== seatIndex) return seat;
          return { ...seat, selected: !seat.selected };
        });
      })
    }));
  };

  const getSelectedSeatsCount = () => {
    let count = 0;
    Object.values(zones).forEach(rows => {
      rows.forEach(row => {
        row.forEach(seat => {
          if (seat.selected) count++;
        });
      });
    });
    return count;
  };

  //  funcion para guardar la compra en el navegador
  const saveToDB = (newlySoldIDs) => {
    // leemos lo que ya habia
    const db = JSON.parse(localStorage.getItem('tickets_db')) || {};
    
    // sacamos los vendidos de este evento
    const currentEventSold = db[event.id] || [];
    
    // juntamos los viejos con los nuevos
    db[event.id] = [...currentEventSold, ...newlySoldIDs];
    
    // guardamos todo de vuelta
    localStorage.setItem('tickets_db', JSON.stringify(db));
  };

  const buyTickets = () => {
    const selectedLabels = [];
    const selectedUniqueIDs = []; // estos ids son los que guardamos

    Object.values(zones).forEach(rows => {
      rows.forEach(row => {
        row.forEach(seat => {
          if (seat.selected) {
            selectedLabels.push(seat.label);
            selectedUniqueIDs.push(seat.uniqueID);
          }
        });
      });
    });

    // guardamos en localstorage
    saveToDB(selectedUniqueIDs);

    // le avisamos al componente padre que se compro
    onPurchase({ event, seats: selectedLabels });
  };

  const renderZone = (zoneName, zoneKey) => {
    if (!zones[zoneKey]) return null;

    return (
      <div className="zone">
        <h3>{zoneName}</h3>
        {zones[zoneKey].map((row, rIndex) => (
          <div className="seat-row" key={rIndex}>
            {row.map((seat, cIndex) => (
              <button
                key={seat.uniqueID}
                type="button"
                // le ponemos la clase occupied si esta vendido
                className={`seat ${seat.occupied ? 'occupied' : ''} ${seat.selected ? 'selected' : ''}`}
                onClick={() => toggleSeat(zoneKey, rIndex, cIndex)}
                disabled={seat.occupied} // deshabilitamos el click real
              >
                {seat.label}
              </button>
            ))}
          </div>
        ))}
      </div>
    );
  };

  const totalSelected = getSelectedSeatsCount();

  return (
    <div className="ticket-selector">
      <h2>Selecciona tus asientos para {event.name}</h2>

      {renderZone('Planta Baja', 'plantaBaja')}
      {renderZone('Planta Alta', 'plantaAlta')}
      {renderZone('Laterales', 'laterales')}

      <div className="actions">
        <button className="cancel-btn" onClick={onCancel} style={{marginRight: '10px'}}>
            Volver
        </button>
        
        <button 
          className="buy-btn" 
          onClick={buyTickets}
          disabled={totalSelected === 0} 
          style={{ opacity: totalSelected === 0 ? 0.5 : 1, cursor: totalSelected === 0 ? 'not-allowed' : 'pointer' }}
        >
            {totalSelected > 0 ? `Comprar (${totalSelected})` : 'Selecciona asientos'}
        </button>
      </div>
    </div>
  );
};

export default TicketSelector;