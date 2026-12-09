import { useState } from "react";
import { NavLink } from "react-router-dom";
import SelectorIdioma from "./SelectorIdioma";
import SelectorTamano from "./SelectorTamano";
import SelectorTema from "./SelectorTema";
import { textos } from "../datos/textos";
import type { Idioma, Tema, Tamano } from "../tipos/tipos";

interface MenuProps {
  idioma: Idioma;
  setIdioma: (valor: Idioma) => void;
  tema: Tema;
  setTema: (valor: Tema) => void;
  tamano: Tamano;
  setTamano: (valor: Tamano) => void;
}

// En computadora se ven los enlaces y los selectores. En celular, todo se abre con ☰.
export default function Menu(props: MenuProps) {
  const t = textos[props.idioma];
  const [abierto, setAbierto] = useState(false);

  return (
    <nav className="navbar">
      <button className="menu-toggle" onClick={() => setAbierto(!abierto)}>
        ☰
      </button>

      <div className={abierto ? "menu-panel open" : "menu-panel"}>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className="nav-link" onClick={() => setAbierto(false)}>{t.inicio}</NavLink>
          </li>
          <li>
            <NavLink to="/catalogo" className="nav-link" onClick={() => setAbierto(false)}>{t.catalogo}</NavLink>
          </li>
          <li>
            <NavLink to="/ofertas" className="nav-link" onClick={() => setAbierto(false)}>{t.ofertas}</NavLink>
          </li>
          <li>
            <NavLink to="/galeria" className="nav-link" onClick={() => setAbierto(false)}>{t.galeria}</NavLink>
          </li>
          <li>
            <NavLink to="/informacion" className="nav-link" onClick={() => setAbierto(false)}>{t.informacion}</NavLink>
          </li>
          <li>
            <NavLink to="/contacto" className="nav-link" onClick={() => setAbierto(false)}>{t.contacto}</NavLink>
          </li>
        </ul>

        <div className="header-controls">
          <SelectorIdioma idioma={props.idioma} setIdioma={props.setIdioma} />
          <SelectorTamano idioma={props.idioma} tamano={props.tamano} setTamano={props.setTamano} />
          <SelectorTema idioma={props.idioma} tema={props.tema} setTema={props.setTema} />
        </div>
      </div>
    </nav>
  );
}
