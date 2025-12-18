import React from "react";
import "./ScrollStack.css";

const ScrollStack = ({ children }) => {
  // Convertimos los hijos en array para saber el índice (0, 1, 2...)
  const items = React.Children.toArray(children);

  return (
    <div className="simple-stack-wrapper">
      <div className="simple-stack-header">
        <h1>Noticias</h1>
      </div>

      {items.map((child, index) => (
        <div 
          key={index} 
          className="simple-sticky-card"
          // AQUÍ ESTÁ EL TRUCO:
          // Cada carta se "pega" un poco más abajo que la anterior (40px de diferencia)
          style={{ top: `calc(10vh + ${index * 40}px)` }}
        >
          {child}
        </div>
      ))}
      
      <div className="simple-stack-footer"></div>
    </div>
  );
};

// Exportamos también el Item para que tu App no se rompa
export const ScrollStackItem = ({ children }) => <>{children}</>;

export default ScrollStack;