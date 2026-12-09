import Banner from "../componentes/Banner";
import Lista from "../componentes/Lista";
import { useProductos } from "../hooks/useProductos";
import { categorias } from "../datos/tienda";
import { textos } from "../datos/textos";
import type { Idioma } from "../tipos/tipos";

interface OfertasProps {
  idioma: Idioma;
}

export default function Ofertas({ idioma }: OfertasProps) {
  const t = textos[idioma];
  const { productos, cargando, error } = useProductos(categorias.celulares);

  
  const ofertas = productos
    .filter((p) => p.discountPercentage > 0)
    .sort((a, b) => b.discountPercentage - a.discountPercentage);

 
  const destacados = [...productos].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <>
      <Banner titulo={t.promoTitulo} texto={t.promoTexto} boton={t.promoBoton} enlace="/catalogo" />

      <section className="section">
        <h1 className="page-heading">{t.ofertasTitulo}</h1>
        <p className="page-text">{t.ofertasTexto}</p>
        {cargando && <p className="status">{t.cargando}</p>}
        {error && <p className="status error">{t.errorApi}</p>}
        {!cargando && !error && ofertas.length === 0 && <p className="status">{t.sinOfertas}</p>}
        {!cargando && !error && ofertas.length > 0 && <Lista productos={ofertas} idioma={idioma} />}
      </section>

      <section className="section">
        <h2>{t.destacados}</h2>
        {cargando && <p className="status">{t.cargando}</p>}
        {error && <p className="status error">{t.errorApi}</p>}
        {!cargando && !error && <Lista productos={destacados} idioma={idioma} />}
      </section>
    </>
  );
}
