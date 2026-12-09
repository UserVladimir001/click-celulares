import { useEffect, useState } from "react";


export function useApi<T>(url: string) {
  const [datos, setDatos] = useState<T | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let activo = true; 

    setCargando(true);
    setError(false);

    fetch(url)
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("La API no respondió");
        return respuesta.json();
      })
      .then((json) => {
        if (activo) {
          setDatos(json);
          setCargando(false);
        }
      })
      .catch(() => {
        if (activo) {
          setError(true);
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [url]);

  return { datos, cargando, error };
}
