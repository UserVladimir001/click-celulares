import { Link } from "react-router-dom";
import { textos } from "../datos/textos";
import { integrantes, contacto } from "../datos/tienda";
import type { Idioma } from "../tipos/tipos";

interface PieProps {
  idioma: Idioma;
}

export default function Pie({ idioma }: PieProps) {
  const t = textos[idioma];
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>CLICK CELULARES</h3>
          <p>{t.textoPie}</p>
        </div>

        <div>
          <h4>{t.contacto}</h4>
          <p>{t.ubicacion}</p>
          <p>{t.telefono}: {contacto.telefono}</p>
          <p>{t.correo}: {contacto.correo}</p>
        </div>

        <div>
          <h4>{t.enlaces}</h4>
          <ul className="footer-links">
            <li><Link to="/">{t.inicio}</Link></li>
            <li><Link to="/catalogo">{t.catalogo}</Link></li>
            <li><Link to="/ofertas">{t.ofertas}</Link></li>
            <li><Link to="/galeria">{t.galeria}</Link></li>
            <li><Link to="/informacion">{t.informacion}</Link></li>
            <li><Link to="/contacto">{t.contacto}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{t.desarrollado}</h4>
          <ul>
            {integrantes.map((nombre) => (
              <li key={nombre}>{nombre}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="footer-bottom">
        © {anio} CLICK CELULARES. {t.derechos}
      </p>
    </footer>
  );
}
