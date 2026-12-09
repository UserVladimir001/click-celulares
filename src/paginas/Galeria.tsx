import Fotos from "../componentes/Fotos";
import { useProductos } from "../hooks/useProductos";
import { categorias } from "../datos/tienda";
import { textos } from "../datos/textos";
import type { Foto, Idioma, Producto } from "../tipos/tipos";

interface GaleriaProps {
  idioma: Idioma;
}


function aFotos(productos: Producto[], prefijo: string): Foto[] {
  return productos.map((p) => ({
    id: prefijo + "-" + p.id,
    imagen: p.thumbnail,
    titulo: p.title,
    marca: p.brand || "",
    descripcion: p.description,
  }));
}

export default function Galeria({ idioma }: GaleriaProps) {
  const t = textos[idioma];
  const celulares = useProductos(categorias.celulares);
  const accesorios = useProductos(categorias.accesorios);

  const cargando = celulares.cargando || accesorios.cargando;
  const error = celulares.error && accesorios.error;

  const fotos = [
    ...aFotos(celulares.productos.slice(0, 12), "celular"),
    ...aFotos(accesorios.productos.slice(0, 8), "accesorio"),
  ];

  return (
    <section className="section">
      <h1 className="page-heading">{t.galeriaTitulo}</h1>
      <p className="page-text">{t.galeriaTexto}</p>
      <p className="page-text hint">{t.galeriaAyuda}</p>

      {cargando && <p className="status">{t.cargando}</p>}
      {error && <p className="status error">{t.errorApi}</p>}
      {!cargando && !error && fotos.length === 0 && <p className="status">{t.sinFotos}</p>}
      {!cargando && !error && fotos.length > 0 && <Fotos fotos={fotos} idioma={idioma} />}
    </section>
  );
}
