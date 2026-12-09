import { useState } from "react";
import Lista from "../componentes/Lista";
import Buscador from "../componentes/Buscador";
import Filtros from "../componentes/Filtros";
import { useProductos } from "../hooks/useProductos";
import { categorias } from "../datos/tienda";
import { textos } from "../datos/textos";
import { filtrar, obtenerMarcas } from "../utilidades/funciones";
import type { Idioma, Rango } from "../tipos/tipos";

interface CatalogoProps {
  idioma: Idioma;
}

export default function Catalogo({ idioma }: CatalogoProps) {
  const t = textos[idioma];
  const { productos, cargando, error } = useProductos(categorias.celulares);

  
  const [texto, setTexto] = useState("");
  const [marca, setMarca] = useState("todas");
  const [rango, setRango] = useState<Rango>("todos");

  const marcas = obtenerMarcas(productos);
  const resultado = filtrar(productos, texto, marca, rango);

  return (
    <section className="section">
      <h1 className="page-heading">{t.catalogoTitulo}</h1>
      <p className="page-text">{t.catalogoTexto}</p>

      <div className="toolbar">
        <Buscador valor={texto} alCambiar={setTexto} idioma={idioma} />
        <Filtros
          idioma={idioma}
          marcas={marcas}
          marca={marca}
          alCambiarMarca={setMarca}
          rango={rango}
          alCambiarRango={setRango}
        />
      </div>

      {cargando && <p className="status">{t.cargando}</p>}
      {error && <p className="status error">{t.errorApi}</p>}

      {!cargando && !error && (
        <>
          <p className="results-count">
            {resultado.length} {t.encontrados}
          </p>
          {resultado.length === 0 ? (
            <p className="status">{t.sinResultados}</p>
          ) : (
            <Lista productos={resultado} idioma={idioma} />
          )}
          <p className="status">{t.notaPrecio}</p>
        </>
      )}
    </section>
  );
}
