import type { Idioma, Producto } from "../tipos/tipos";
import { textos } from "../datos/textos";
import Tarjeta from "./Tarjeta";

interface ListaProps {
  productos: Producto[];
  idioma: Idioma;
}


export default function Lista({ productos, idioma }: ListaProps) {
  const t = textos[idioma];

  if (productos.length === 0) {
    return <p className="status">{t.sinCelulares}</p>;
  }

  return (
    <div className="product-grid">
      {productos.map((producto) => (
        <Tarjeta key={producto.id} producto={producto} idioma={idioma} />
      ))}
    </div>
  );
}
