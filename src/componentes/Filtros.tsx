import { textos } from "../datos/textos";
import type { Idioma, Rango } from "../tipos/tipos";

interface FiltrosProps {
  idioma: Idioma;
  marcas: string[];
  marca: string;
  alCambiarMarca: (nueva: string) => void;
  rango: Rango;
  alCambiarRango: (nuevo: Rango) => void;
}

export default function Filtros(props: FiltrosProps) {
  const t = textos[props.idioma];

  return (
    <>
      <div className="field">
        <label htmlFor="marca">{t.marca}</label>
        <select id="marca" value={props.marca} onChange={(e) => props.alCambiarMarca(e.target.value)}>
          <option value="todas">{t.todasMarcas}</option>
          {props.marcas.map((nombre) => (
            <option key={nombre} value={nombre}>
              {nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="precio">{t.precio}</label>
        <select id="precio" value={props.rango} onChange={(e) => props.alCambiarRango(e.target.value as Rango)}>
          <option value="todos">{t.todosPrecios}</option>
          <option value="menos">{t.precioMenos}</option>
          <option value="medio">{t.precioMedio}</option>
          <option value="mas">{t.precioMas}</option>
        </select>
      </div>
    </>
  );
}
