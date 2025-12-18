import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// importamos las vistas
import Cabecera from './components/Cabecera';
import PiePagina from './components/PiePagina';
import Home from './components/Home';
import GaleriaP from './components/GaleriaP';
import Noticias from './components/Noticias';
import Presentaciones from './components/Presentaciones';
import InscripcionesP from './components/InscripcionesP';
import SobreIdentidades from './components/SobreIdentidades';






function App() {
  return (
    <BrowserRouter>
      <div id="app">
        
        <Cabecera />

        <main className="main-content">
          <Routes>
            {/*carga home como predeterminado*/}
            <Route path="/" element={<Home />} />
            
            <Route path="/noticias" element={<Noticias />} />
            <Route path="/presentaciones" element={<Presentaciones />} />
            <Route path="/inscripciones" element={<InscripcionesP />} />
            <Route path="/galeria" element={<GaleriaP />} />
            <Route path="/sobre" element={<SobreIdentidades />} />
            
            <Route path="*" element={<h2 style={{textAlign: 'center', marginTop: '100px'}}>404 - Página no encontrada</h2>} />
          </Routes>
        </main>

        <PiePagina />
        
      </div>
    </BrowserRouter>
  );
}

export default App;