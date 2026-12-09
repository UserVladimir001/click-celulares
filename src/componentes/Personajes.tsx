import { textos } from "../datos/textos";
import type { Idioma, Personaje } from "../tipos/tipos";

interface PersonajesProps {
  personajes: Personaje[];
  idioma: Idioma;
}

// Muestra cada personaje con su imagen, usando map.
export default function Personajes({ personajes, idioma }: PersonajesProps) {
  const t = textos[idioma];

  return (
    <div className="info-grid">
      {personajes.map((p) => (
        <div key={p.id} className="info-card">
          <img src={p.image} alt={p.name} className="flag" />
          <h3>{p.name}</h3>
          <p>{t.especie}: {p.species}</p>
          <p>{t.estado}: {p.status}</p>
        </div>
      ))}
    </div>
  );
}
