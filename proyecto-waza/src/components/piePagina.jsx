import React from 'react';
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import './piePagina.css'; 
export default function PiePagina() {
  return (
    <footer className="footer"> {}
      <div className="contacto">
        <h2>SÍGUENOS EN REDES</h2>
      </div>

      <ul className="wrapper">
        
        {/* facebook*/}
        <li className="icon facebook">
          <span className="tooltip">Facebook</span>
          <a href="https://www.facebook.com/IdentidadesBolivia?locale=es_LA" target="_blank" rel="noreferrer">
             <FaFacebookF />
          </a>
        </li>

        {/* instagram*/}
        <li className="icon instagram">
          <span className="tooltip">Instagram</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
        </li>

        {/* youtube */}
        <li className="icon youtube">
          <span className="tooltip">Youtube</span>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">
            <FaYoutube />
          </a>
        </li>

        {/* wasap */}
        <li className="icon whatsapp">
          <span className="tooltip">WhatsApp</span>
          <a href="https://whatsapp.com" target="_blank" rel="noreferrer">
            <FaWhatsapp />
          </a>
        </li>

      </ul>
    </footer>
  );
}