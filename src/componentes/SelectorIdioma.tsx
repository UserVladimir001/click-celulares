import { textos } from "../datos/textos";
import type { Idioma } from "../tipos/tipos";

interface SelectorIdiomaProps {
  idioma: Idioma;
  setIdioma: (valor: Idioma) => void;
}

export default function SelectorIdioma({ idioma, setIdioma }: SelectorIdiomaProps) {
  const t = textos[idioma];

  return (
    <div className="selector">
      <label htmlFor="idioma">{t.idioma}:</label>
      <select id="idioma" value={idioma} onChange={(e) => setIdioma(e.target.value as Idioma)}>
        <option value="es">Español</option>
        <option value="en">English</option>
      </select>
    </div>
  );
}
