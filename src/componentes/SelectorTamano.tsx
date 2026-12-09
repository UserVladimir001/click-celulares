import { textos } from "../datos/textos";
import type { Idioma, Tamano } from "../tipos/tipos";

interface SelectorTamanoProps {
  idioma: Idioma;
  tamano: Tamano;
  setTamano: (valor: Tamano) => void;
}

export default function SelectorTamano({ idioma, tamano, setTamano }: SelectorTamanoProps) {
  const t = textos[idioma];

  return (
    <div className="selector">
      <label htmlFor="tamano">{t.tamanoLetra}:</label>
      <select id="tamano" value={tamano} onChange={(e) => setTamano(e.target.value as Tamano)}>
        <option value="pequeno">{t.pequeno}</option>
        <option value="mediano">{t.mediano}</option>
        <option value="normal">{t.normal}</option>
        <option value="grande">{t.grande}</option>
        <option value="muyGrande">{t.muyGrande}</option>
      </select>
    </div>
  );
}
