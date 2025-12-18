import React from 'react';
import { NavLink } from 'react-router-dom'; 
import "./cabecera.css";

export default function Cabecera() {
  return (
    // usamos classname en lugar de class
    <header className="header">
      
      <div className="logo">
        {/* el logo tambien nos lleva al inicio */}
        <NavLink to="/">
          <img src="/store/Imagenes/logoIdentidades.png" alt="Logo Identidades" />
        </NavLink>
        <h1 className="ballet">Identidades</h1> 
      </div>

      <nav className="navbar">
        <ul id="nav-list">
          <li className="opcion">
            {/* navlink detecta si estamos en la pagina activa para pintarla */}
            <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
              Inicio
            </NavLink>
          </li>
          
          <li className="opcion">
            <NavLink to="/noticias" className={({ isActive }) => isActive ? "active-link" : ""}>
              Noticias
            </NavLink>
          </li>

          <li className="opcion">
            <NavLink to="/presentaciones" className={({ isActive }) => isActive ? "active-link" : ""}>
              Presentación
            </NavLink>
          </li>

          <li className="opcion">
            <NavLink to="/inscripciones" className={({ isActive }) => isActive ? "active-link" : ""}>
              Inscripciones
            </NavLink>
          </li>

          <li className="opcion">
            <NavLink to="/galeria" className={({ isActive }) => isActive ? "active-link" : ""}>
              Galería
            </NavLink>
          </li>

          <li className="opcion">
            <NavLink to="/sobre" className={({ isActive }) => isActive ? "active-link" : ""}>
              Sobre Identidades
            </NavLink>
          </li>
        </ul> 
      </nav>
    </header>
  );
}