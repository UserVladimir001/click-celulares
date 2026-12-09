import Formulario from "../componentes/Formulario";
import ListaMensajes from "../componentes/ListaMensajes";
import Mapa from "../componentes/Mapa";
import { textos } from "../datos/textos";
import { integrantes, contacto } from "../datos/tienda";
import type { Idioma, Mensaje } from "../tipos/tipos";

interface ContactoProps {
  idioma: Idioma;
  mensajes: Mensaje[];
  setMensajes: (valor: Mensaje[]) => void;
}

export default function Contacto({ idioma, mensajes, setMensajes }: ContactoProps) {
  const t = textos[idioma];

  
  function agregarMensaje(nuevo: Mensaje) {
    setMensajes([...mensajes, nuevo]);
  }

  return (
    <>
      <section className="section">
        <h1 className="page-heading">{t.contactoPagina}</h1>
        <p className="page-text">{t.contactoTexto}</p>

        <h2>{t.datosTienda}</h2>
        <div className="info-grid">
          <div className="info-card">
            <h3>{t.direccion}</h3>
            <p>{t.ubicacion}</p>
          </div>
          <div className="info-card">
            <h3>{t.telefono}</h3>
            <p>{contacto.telefono}</p>
          </div>
          <div className="info-card">
            <h3>{t.correo}</h3>
            <p>{contacto.correo}</p>
          </div>
          <div className="info-card">
            <h3>{t.horario}</h3>
            <p>{t.horarioTexto}</p>
          </div>
        </div>
      </section>

      <section className="section two-columns">
        <div>
          <h2>{t.formTitulo}</h2>
          <Formulario idioma={idioma} alEnviar={agregarMensaje} />
        </div>
        <Mapa idioma={idioma} />
      </section>

      <section className="section">
        <h2>{t.mensajesEnviados}</h2>
        <ListaMensajes mensajes={mensajes} idioma={idioma} />
      </section>

      <section className="section">
        <h2>{t.desarrollado}</h2>
        <ul className="team-list">
          {integrantes.map((nombre) => (
            <li key={nombre}>{nombre}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
