import { textos } from "../datos/textos";
import type { Idioma } from "../tipos/tipos";

interface BuscadorProps {
  valor: string;
  alCambiar: (nuevo: string) => void;
  idioma: Idioma;
}


export default function Buscador({ valor, alCambiar, idioma }: BuscadorProps) {
  const t = textos[idioma];

  return (
    <div className="field">
      <label htmlFor="buscador">{t.buscar}</label>
      <input
        id="buscador"
        type="search"
        value={valor}
        placeholder={t.buscarAyuda}
        onChange={(e) => alCambiar(e.target.value)}
      />
    </div>
  );
}
