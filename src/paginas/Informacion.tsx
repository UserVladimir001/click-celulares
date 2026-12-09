import Personajes from "../componentes/Personajes";
import Opiniones from "../componentes/Opiniones";
import { useApi } from "../hooks/useApi";
import { useProductos } from "../hooks/useProductos";
import { categorias } from "../datos/tienda";
import { textos } from "../datos/textos";
import type { Idioma, Opinion, RespuestaPersonajes } from "../tipos/tipos";

interface InformacionProps {
  idioma: Idioma;
}


export default function Informacion({ idioma }: InformacionProps) {
  const t = textos[idioma];

  const personajes = useApi<RespuestaPersonajes>("https://rickandmortyapi.com/api/character");
  const celulares = useProductos(categorias.celulares);

  
  const opiniones: Opinion[] = [];
  for (const p of celulares.productos) {
    for (const r of p.reviews) {
      opiniones.push({
        id: opiniones.length,
        nombre: r.reviewerName,
        comentario: r.comment,
        calificacion: r.rating,
        producto: p.title,
      });
    }
  }

  return (
    <section className="section">
      <h1 className="page-heading">{t.infoTitulo}</h1>
      <p className="page-text">{t.infoTexto}</p>

      <h2>{t.compradoresTitulo}</h2>
      {personajes.cargando && <p className="status">{t.cargando}</p>}
      {personajes.error && <p className="status error">{t.errorDatos}</p>}
      {personajes.datos && <Personajes personajes={personajes.datos.results.slice(0, 6)} idioma={idioma} />}

      <h2>{t.opinionesTitulo}</h2>
      {celulares.cargando && <p className="status">{t.cargando}</p>}
      {celulares.error && <p className="status error">{t.errorDatos}</p>}
      {!celulares.cargando && !celulares.error && <Opiniones opiniones={opiniones.slice(0, 6)} />}

      <p className="status">{t.fuentes}</p>
    </section>
  );
}
