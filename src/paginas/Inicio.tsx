import { Link } from "react-router-dom";
import Banner from "../componentes/Banner";
import Lista from "../componentes/Lista";
import { useProductos } from "../hooks/useProductos";
import { categorias } from "../datos/tienda";
import { textos } from "../datos/textos";
import { obtenerMarcas } from "../utilidades/funciones";
import type { Idioma } from "../tipos/tipos";

interface InicioProps {
  idioma: Idioma;
}

export default function Inicio({ idioma }: InicioProps) {
  const t = textos[idioma];
  const { productos, cargando, error } = useProductos(categorias.celulares);

  
  const destacados = productos.slice(0, 4);
  const ofertas = [...productos].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 4);
  const marcas = obtenerMarcas(productos);

  return (
    <>
      <Banner titulo={t.tituloBanner} texto={t.textoBanner} boton={t.botonBanner} enlace="/ofertas" imagen="/imagen-principal.svg" />

      <section className="section">
        <h2>{t.quienesSomos}</h2>
        <p>{t.quienesTexto}</p>
      </section>

      <section className="section">
        <h2>{t.destacados}</h2>
        {cargando && <p className="status">{t.cargando}</p>}
        {error && <p className="status error">{t.errorApi}</p>}
        {!cargando && !error && <Lista productos={destacados} idioma={idioma} />}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{t.ofertasEspeciales}</h2>
          <Link to="/ofertas" className="btn btn-outline">
            {t.verTodas}
          </Link>
        </div>
        {cargando && <p className="status">{t.cargando}</p>}
        {error && <p className="status error">{t.errorApi}</p>}
        {!cargando && !error && <Lista productos={ofertas} idioma={idioma} />}
      </section>

      <section className="section">
        <h2>{t.marcas}</h2>
        <div className="brands">
          {marcas.map((marca) => (
            <span key={marca} className="brand-chip">
              {marca}
            </span>
          ))}
        </div>
      </section>

      <section className="section cta">
        <Link to="/catalogo" className="btn btn-primary">
          {t.verCatalogo}
        </Link>
      </section>
    </>
  );
}
