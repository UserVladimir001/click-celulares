import { useState } from "react";
import type { Foto, Idioma } from "../tipos/tipos";
import { textos } from "../datos/textos";

interface FotosProps {
  fotos: Foto[];
  idioma: Idioma;
}


export default function Fotos({ fotos, idioma }: FotosProps) {
  const t = textos[idioma];
  const [elegida, setElegida] = useState<Foto | null>(null);

  return (
    <>
      <div className="gallery-grid">
        {fotos.map((foto) => (
          <article key={foto.id} className="gallery-card" onClick={() => setElegida(foto)}>
            <img src={foto.imagen} alt={foto.titulo} />
            <div className="gallery-card-info">
              <p className="product-brand">{foto.marca}</p>
              <h3>{foto.titulo}</h3>
              <p className="product-rating">{foto.descripcion.slice(0, 90)}...</p>
              <span className="btn-small">{t.ampliar}</span>
            </div>
          </article>
        ))}
      </div>

      {elegida && (
        <div className="lightbox" onClick={() => setElegida(null)}>
          <div className="lightbox-content">
            <button className="btn-small lightbox-close">✕ {t.cerrar}</button>
            <img src={elegida.imagen} alt={elegida.titulo} />
            <h3>{elegida.titulo}</h3>
            <p className="product-brand">{elegida.marca}</p>
            <p>{elegida.descripcion}</p>
          </div>
        </div>
      )}
    </>
  );
}
