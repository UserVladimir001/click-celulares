import { textos } from "../datos/textos";
import type { Idioma, Mensaje } from "../tipos/tipos";

interface ListaMensajesProps {
  mensajes: Mensaje[];
  idioma: Idioma;
}


export default function ListaMensajes({ mensajes, idioma }: ListaMensajesProps) {
  const t = textos[idioma];

  if (mensajes.length === 0) {
    return <p className="status">{t.sinMensajes}</p>;
  }

  return (
    <div className="info-grid">
      {mensajes.map((m) => (
        <div key={m.id} className="info-card">
          <h3>{m.nombre}</h3>
          <p>{t.correo}: {m.correo}</p>
          {m.telefono !== "" && <p>{t.telefono}: {m.telefono}</p>}
          <p>{m.mensaje}</p>
        </div>
      ))}
    </div>
  );
}
