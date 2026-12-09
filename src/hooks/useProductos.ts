import { useApi } from "./useApi";
import type { Producto } from "../tipos/tipos";


export function useProductos(categoria: string) {
  const { datos, cargando, error } = useApi<{ products: Producto[] }>(
    "https://dummyjson.com/products/category/" + categoria
  );

  const productos = datos ? datos.products : [];
  return { productos, cargando, error };
}
