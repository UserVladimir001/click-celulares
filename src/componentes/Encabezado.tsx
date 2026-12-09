import { Link } from "react-router-dom";
import Menu from "./Menu";
import { textos } from "../datos/textos";
import type { Idioma, Tema, Tamano } from "../tipos/tipos";

interface EncabezadoProps {
  idioma: Idioma;
  setIdioma: (valor: Idioma) => void;
  tema: Tema;
  setTema: (valor: Tema) => void;
  tamano: Tamano;
  setTamano: (valor: Tamano) => void;
}

export default function Encabezado(props: EncabezadoProps) {
  const t = textos[props.idioma];

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo">
          CLICK <span>CELULARES</span>
        </Link>
        <p className="slogan">{t.slogan}</p>
      </div>
      <Menu
        idioma={props.idioma}
        setIdioma={props.setIdioma}
        tema={props.tema}
        setTema={props.setTema}
        tamano={props.tamano}
        setTamano={props.setTamano}
      />
    </header>
  );
}
