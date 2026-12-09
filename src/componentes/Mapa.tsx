import { textos } from "../datos/textos";
import { ubicacion } from "../datos/tienda";
import type { Idioma } from "../tipos/tipos";

interface MapaProps {
  idioma: Idioma;
}


export default function Mapa({ idioma }: MapaProps) {
  const t = textos[idioma];
  const lat = ubicacion.lat;
  const lng = ubicacion.lng;
  const margen = 0.01;

  const caja = [lng - margen, lat - margen, lng + margen, lat + margen].join(",");
  const urlMapa =
    "https://www.openstreetmap.org/export/embed.html?bbox=" + caja + "&layer=mapnik&marker=" + lat + "," + lng;
  const urlAbrir =
    "https://www.openstreetmap.org/?mlat=" + lat + "&mlon=" + lng + "#map=15/" + lat + "/" + lng;

  return (
    <section className="map-section">
      <h2>{t.mapaTitulo}</h2>
      <iframe className="map-frame" title={t.mapaTitulo} src={urlMapa} />
      <p className="map-note">{t.mapaNota}</p>
      <a className="btn btn-outline" href={urlAbrir} target="_blank" rel="noreferrer">
        {t.mapaAbrir}
      </a>
    </section>
  );
}
