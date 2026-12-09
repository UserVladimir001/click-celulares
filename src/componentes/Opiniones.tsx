import type { Opinion } from "../tipos/tipos";

interface OpinionesProps {
  opiniones: Opinion[];
}

// Muestra cada reseña de un celular, usando map.
export default function Opiniones({ opiniones }: OpinionesProps) {
  return (
    <div className="info-grid">
      {opiniones.map((o) => (
        <div key={o.id} className="info-card">
          <h3>{o.nombre}</h3>
          <p className="product-brand">{o.producto}</p>
          <p className="product-rating">★ {o.calificacion}</p>
          <p>{o.comentario}</p>
        </div>
      ))}
    </div>
  );
}
