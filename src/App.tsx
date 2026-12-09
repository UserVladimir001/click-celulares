import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Encabezado from "./componentes/Encabezado";
import Pie from "./componentes/Pie";
import Inicio from "./paginas/Inicio";
import Catalogo from "./paginas/Catalogo";
import Ofertas from "./paginas/Ofertas";
import Galeria from "./paginas/Galeria";
import Contacto from "./paginas/Contacto";
import Informacion from "./paginas/Informacion";
import type { Idioma, Tema, Tamano, Mensaje } from "./tipos/tipos";


const tamanos = {
  pequeno: "14px",
  mediano: "15px",
  normal: "16px",
  grande: "18px",
  muyGrande: "20px",
};

export default function App() {
  
  const [idioma, setIdioma] = useState<Idioma>("es");
  const [tema, setTema] = useState<Tema>("azul");
  const [tamano, setTamano] = useState<Tamano>("normal");
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);

  
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
    document.documentElement.style.fontSize = tamanos[tamano];
    document.documentElement.lang = idioma;
  }, [tema, tamano, idioma]);

  return (
    <div className="app">
      <Encabezado
        idioma={idioma}
        setIdioma={setIdioma}
        tema={tema}
        setTema={setTema}
        tamano={tamano}
        setTamano={setTamano}
      />
      <main>
        <Routes>
          <Route path="/" element={<Inicio idioma={idioma} />} />
          <Route path="/catalogo" element={<Catalogo idioma={idioma} />} />
          <Route path="/ofertas" element={<Ofertas idioma={idioma} />} />
          <Route path="/galeria" element={<Galeria idioma={idioma} />} />
          <Route path="/informacion" element={<Informacion idioma={idioma} />} />
          <Route path="/contacto" element={<Contacto idioma={idioma} mensajes={mensajes} setMensajes={setMensajes} />} />
          <Route path="*" element={<Inicio idioma={idioma} />} />
        </Routes>
      </main>
      <Pie idioma={idioma} />
    </div>
  );
}
