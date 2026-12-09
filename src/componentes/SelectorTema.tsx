import { textos } from "../datos/textos";
import type { Idioma, Tema } from "../tipos/tipos";

interface SelectorTemaProps {
  idioma: Idioma;
  tema: Tema;
  setTema: (valor: Tema) => void;
}

// Un solo botón: cada clic cambia al siguiente tema (azul, claro, oscuro).
export default function SelectorTema({ idioma, tema, setTema }: SelectorTemaProps) {
  const t = textos[idioma];
  const nombres = { azul: t.azul, claro: t.claro, oscuro: t.oscuro };
  // Cada clic pasa al siguiente tema.
  function cambiar() {
    if (tema === "azul") {
      setTema("claro");
    } else if (tema === "claro") {
      setTema("oscuro");
    } else {
      setTema("azul");
    }
  }

  return (
    <div className="selector">
      <button className="btn-small active" onClick={cambiar}>
        {t.tema}: {nombres[tema]} ▸
      </button>
    </div>
  );
}
