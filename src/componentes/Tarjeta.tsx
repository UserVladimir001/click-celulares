import { useState } from "react";
import type { Idioma, Producto } from "../tipos/tipos";
import { textos } from "../datos/textos";
import { descripcionesEs } from "../datos/tienda";
import { formatoBs } from "../utilidades/funciones";

interface TarjetaProps {
  producto: Producto;
  idioma: Idioma;
}


export default function Tarjeta({ producto, idioma }: TarjetaProps) {
  const t = textos[idioma];
  const [encima, setEncima] = useState(false);
  const [verMas, setVerMas] = useState(false);


  const precioAnterior = producto.price / (1 - producto.discountPercentage / 100);

 
  let descripcion = producto.description;
  if (idioma === "es" && descripcionesEs[producto.title]) {
    descripcion = descripcionesEs[producto.title];
  }

  return (
    <article
      className={encima ? "product-card hovered" : "product-card"}
      onMouseEnter={() => setEncima(true)}
      onMouseLeave={() => setEncima(false)}
    >
      <img src={producto.thumbnail} alt={producto.title} className="product-image" />

      <div className="product-info">
        {producto.brand && <p className="product-brand">{producto.brand}</p>}
        <h3>{producto.title}</h3>

        <div className="price-row">
          <span className="price">{formatoBs(producto.price)}</span>
          {producto.discountPercentage > 0 && (
            <>
              <span className="old-price">{formatoBs(precioAnterior)}</span>
              <span className="discount">-{Math.round(producto.discountPercentage)}%</span>
            </>
          )}
        </div>

        {encima && (
          <p className="product-rating">
            ★ {producto.rating} · {t.calificacion}
          </p>
        )}

        {verMas && <p className="product-description">{descripcion}</p>}

        <button className="btn btn-outline" onClick={() => setVerMas(!verMas)}>
          {verMas ? t.ocultarDetalles : t.verDetalles}
        </button>
      </div>
    </article>
  );
}
